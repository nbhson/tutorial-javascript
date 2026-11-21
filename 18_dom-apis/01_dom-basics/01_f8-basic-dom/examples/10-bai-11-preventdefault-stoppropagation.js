// preventDefault — chặn hành vi mặc định
a.onclick = (e) => { e.preventDefault(); };

// stopPropagation — chặn bubbling lên parent
child.onclick = (e) => { e.stopPropagation(); };
// parent.onclick sẽ KHÔNG chạy
