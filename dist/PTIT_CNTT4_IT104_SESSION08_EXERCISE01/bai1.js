var weekDays;
(function (weekDays) {
    weekDays["Monday"] = "Th\u1EE9 hai";
    weekDays["Tuesday"] = "Th\u1EE9 ba";
    weekDays["Wednesday"] = "Th\u1EE9 t\u01B0";
    weekDays["Thursday"] = "Th\u1EE9 n\u0103m";
    weekDays["Friday"] = "Th\u1EE9 s\u00E1u";
    weekDays["Saturday"] = "Th\u1EE9 b\u1EA3y";
    weekDays["Sunday"] = "ch\u1EE7 nh\u1EADt";
})(weekDays || (weekDays = {}));
for (const day in weekDays) {
    console.log(weekDays[day]);
}
