// 手机端缺陷复发复开入口：与工作台同源，离线写入约定的 localStorage 收件箱，
// 由工作台「接收手机端申请」统一执行复开规则（幂等去重、轮次、接班清单回写）。
import { $, notify, action } from "./client.js";

const ENTRIES_KEY = "patrol-notes:entries";
const INBOX_KEY = "patrol-notes:mobile-inbox";

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function loadEntries() {
  return readJSON(ENTRIES_KEY, {});
}

function loadInbox() {
  return readJSON(INBOX_KEY, []);
}

function saveInbox(items) {
  writeJSON(INBOX_KEY, items);
}

function reopenableDefects() {
  const entries = loadEntries();
  const defects = entries.defect ?? [];
  const tickets = entries.reinspection ?? [];
  // 只有已结案（已确认）且没有未结案复检单的缺陷才能复开；
  // 另一个确实不同的缺陷不会因为同一张照片被一起复开——下拉里逐个选择。
  return defects.filter((defect) => {
    if (defect.status !== "已确认") return false;
    const open = tickets.some(
      (ticket) =>
        Number(ticket["关联缺陷"]) === Number(defect.id) &&
        ticket.status !== "复检结案",
    );
    return !open;
  });
}

function openTickets() {
  const tickets = loadEntries().reinspection ?? [];
  return tickets.filter((ticket) => ticket.status !== "复检结案");
}

function renderOptions() {
  const defectSelect = $("reopen-defect");
  defectSelect.replaceChildren(
    new Option("请选择已结案缺陷", ""),
    ...reopenableDefects().map(
      (defect) =>
        new Option(
          `${defect["登记编号"]} · ${defect["缺陷部位"]}（第${defect["当前轮次"] ?? 1}轮）`,
          String(defect.id),
        ),
    ),
  );

  const ticketSelect = $("observation-ticket");
  ticketSelect.replaceChildren(
    new Option("请选择待现场确认的复检单", ""),
    ...openTickets().map(
      (ticket) =>
        new Option(
          `${ticket["登记编号"]}（第${ticket["轮次"]}轮 · ${ticket.status}）`,
          String(ticket.id),
        ),
    ),
  );
}

async function hashPhoto(file) {
  const buffer = await file.arrayBuffer();
  const digest = await crypto.subtle.digest("SHA-256", buffer);
  const hex = Array.from(new Uint8Array(digest))
    .slice(0, 8)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  return { photoKey: `PHOT-MOB-${hex}`, dataUrl: await asDataUrl(file) };
}

function asDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

let pickedPhoto = { photoKey: "", dataUrl: "", name: "" };

action($("reopen-photo"), "change", async (event) => {
  const file = event.target.files?.[0];
  if (!file) return;
  pickedPhoto = { ...(await hashPhoto(file)), name: file.name };
  $("reopen-photo-key").textContent = `照片指纹：${pickedPhoto.photoKey}（同图重复提交只开一张单）`;
});

action($("reopen-form"), "submit", async () => {
  const defectId = Number($("reopen-defect").value);
  if (!defectId) throw new Error("请选择要复开的缺陷");
  if (!pickedPhoto.photoKey) throw new Error("请先拍摄复发照片");

  const entries = loadEntries();
  const defect = (entries.defect ?? []).find((item) => Number(item.id) === defectId);
  const inbox = loadInbox();

  // 同一张复发照片重复提交：本机与工作台两侧都幂等，只产生一张新单。
  const samePhoto = inbox.find(
    (item) =>
      item.kind === "reopen" &&
      Number(item.defectId) === defectId &&
      item.photoKey === pickedPhoto.photoKey,
  );
  if (samePhoto) {
    notify("该复发照片已提交过复开申请，未重复开单");
    renderInbox();
    return;
  }
  const existingTicket = (entries.reinspection ?? []).find(
    (ticket) =>
      Number(ticket["关联缺陷"]) === defectId &&
      ticket["复发照片"] === pickedPhoto.photoKey,
  );
  if (existingTicket) {
    notify(`照片已对应复检单 ${existingTicket["登记编号"]}，未重复开单`);
    renderInbox();
    return;
  }

  inbox.push({
    id: crypto.randomUUID(),
    kind: "reopen",
    defectId,
    photoKey: pickedPhoto.photoKey,
    photoName: pickedPhoto.name,
    photoData: pickedPhoto.dataUrl,
    note: $("reopen-note").value.trim(),
    operator: $("reopen-operator").value.trim(),
    createdAt: Date.now(),
    state: "待接收",
  });
  saveInbox(inbox);
  $("reopen-form").reset();
  pickedPhoto = { photoKey: "", dataUrl: "", name: "" };
  $("reopen-photo-key").textContent = "尚未选择照片";
  renderInbox();
  notify(
    `已离线提交：缺陷 ${defect?.["登记编号"] ?? defectId} 的复发复开申请，等待工作台接收`,
  );
});

action($("observation-form"), "submit", async () => {
  const ticketId = Number($("observation-ticket").value);
  const text = $("observation-text").value.trim();
  if (!ticketId) throw new Error("请选择复检单");
  if (!text) throw new Error("请填写现场观察");

  const inbox = loadInbox();
  inbox.push({
    id: crypto.randomUUID(),
    kind: "observation",
    ticketId,
    note: text,
    operator: $("reopen-operator").value.trim(),
    createdAt: Date.now(),
    state: "待接收",
  });
  saveInbox(inbox);
  $("observation-form").reset();
  renderInbox();
  notify("现场观察已离线交回，晚到的老报告不会影响这份观察入单");
});

function renderInbox() {
  const inbox = loadInbox();
  const container = $("reopen-items");
  container.replaceChildren(
    ...inbox
      .slice()
      .reverse()
      .map((item) => {
        const article = document.createElement("article");
        const title = document.createElement("strong");
        const meta = document.createElement("small");
        title.textContent =
          item.kind === "reopen"
            ? `复发复开 · 缺陷#${item.defectId} · ${item.photoKey ?? ""}`
            : `现场观察 · 复检单#${item.ticketId}`;
        meta.textContent = `${new Date(item.createdAt).toLocaleString()} · ${item.state}${item.message ? ` · ${item.message}` : ""}`;
        article.append(title, meta);
        return article;
      }),
  );
}

renderOptions();
renderInbox();
