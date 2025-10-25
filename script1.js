
const friends = [
    { name: "Олена Іваненко", dob: "1994-10-25", phone: "+380671112233" },
    { name: "Петро Коваленко", dob: "2000-10-27", phone: "" },
    { name: "Марина Савченко", dob: "1988-10-22", phone: "+380638765432" },
    { name: "Іван Гнатюк", dob: "1999-02-29", phone: "+380501234567" }
];


function daysUntilBirthday(textDob, nowDate = new Date()) {
    const [y, m, d] = textDob.split("-").map(Number);
    const currentYear = nowDate.getFullYear();

    let bMonth = m - 1;
    let bDay = d;

    if (m === 2 && d === 29) {
        const isLeap = (year) => (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
        if (!isLeap(currentYear)) {
            bDay = 28;
        }
    }

    let next = new Date(currentYear, bMonth, bDay);
    next.setHours(0,0,0,0);

    const today = new Date(nowDate.getFullYear(), nowDate.getMonth(), nowDate.getDate(), 0,0,0,0);

    if (next < today) {
        const nextYear = currentYear + 1;
        if (m === 2 && d === 29) {
            const isLeap = (year) => (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
            bDay = isLeap(nextYear) ? 29 : 28;
        } else {
            bDay = d;
        }
        next = new Date(nextYear, m - 1, bDay);
        next.setHours(0,0,0,0);
    }

    const msPerDay = 24 * 60 * 60 * 1000;
    const diffMs = next.getTime() - today.getTime();
    return Math.round(diffMs / msPerDay);
}

function renderFriend(friend, idx, nowDate) {
    const days = daysUntilBirthday(friend.dob, nowDate);
    const [y, m, d] = friend.dob.split("-");
    const dobStr = `${d}.${m}.${y}`;
    let className = "";

    const phoneDisplay = friend.phone && friend.phone.trim() ? friend.phone.trim() : "(не вказано)";

    let message = "";

    if (days === 0) {
        if (friend.phone && friend.phone.trim()) {
            message = `Сьогодні - день народження. Позвоніть по телефону: ${friend.phone.trim()}`;
        } else {
            message = "Сьогодні - день народження. Номер телефону не вказано!";
        } 
        className="birthday";
    } else if (days < 3) {
        message = `Через ${days} дні потрібно відправити вітальну листівку.`;
        className="warning";
    } else {
        message = "Нагадування відсутнє (через 3 дні або сьогодні).";
    }

    if (!friend.phone || !friend.phone.trim()) {
        message += " ⚠️ Номер телефону не вказано.";
    }

    return `
        <tr>
        <td>${friend.name}</td>
        <td>${dobStr}</td>
        <td>${phoneDisplay}</td>
        <td style="text-align:center;">${days}</td>
        <td class="${className}">${message}</td>
        </tr>
        `;
}

function checkBirthdays() {
    const out = document.getElementById('output');
    if (!out) return;
    out.innerHTML = '';


    let headTable = `
        <thead>
            <tr>
                <th>Ім’я друга</th>
                <th>Дата народження</th>
                <th>Номер телефону</th>
                <th>Днів до ДН</th>
                <th>Повідомлення</th>
            </tr>
        </thead>
    `;

    out.insertAdjacentHTML('beforeend', headTable);

    const now = new Date();
    friends.forEach((f, i) => {
        out.insertAdjacentHTML('beforeend', renderFriend(f, i, now));
    });
}

