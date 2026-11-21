// Di chuyển item đầu tiên xuống cuối
const first = list.firstElementChild;
if (first) list.appendChild(first);

// Hoặc đưa lên đầu
const last = list.lastElementChild;
if (last) list.insertBefore(last, list.firstElementChild);
