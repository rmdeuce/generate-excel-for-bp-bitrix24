import * as XLSX from "xlsx";

const removeBracketedText = (text) => {
  return text.replace(/^(?:[^:]*:){2}\s*|^.*$/g, '').trim();
};

const ExcelGenerator = (users, inputValue) => {
  const familliarUsers = [];
  const notFamilliarUsers = [];
  const objectionUsers = [];

  const objectionUsersRegexp = new RegExp("Не ознакомлен\\(а\\)");

  for (let i = 0; i < users.length; i++) {
    if (users[i].NOTE.match("одобрил") || users[i].NOTE.match("ознакомился")) {
      familliarUsers.push(users[i]);
    }
    if (users[i].NOTE.match("отклонил")) {
      notFamilliarUsers.push(users[i]);
    }
    if (users[i].NOTE.match(objectionUsersRegexp)) {
      objectionUsers.push(users[i]);
    }
  }

  const combinedData = [];

  const addUsersWithHeader = (header, users) => {
    combinedData.push({ Статус: header });
    users.forEach((user) => {
      const formattedUser = {
        ФИО: user.FULL_NAME,
        Должность: user.WORK_POSITION,
        Подразделение: Array.isArray(user.DEPARTMENTS) ? user.DEPARTMENTS.join(", ") : '',
        Комментарий: removeBracketedText(user.NOTE),
      };
      combinedData.push(formattedUser);
    });
    combinedData.push({});
  };

  addUsersWithHeader("Ознакомленные пользователи", familliarUsers);
  addUsersWithHeader("Ознакомились, есть комментарии", notFamilliarUsers);
  addUsersWithHeader("Не ознакомленные пользователи", objectionUsers);

  const worksheet = XLSX.utils.json_to_sheet(combinedData);

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Лист");

  XLSX.writeFile(workbook, `Отчет по ознакомлению №${inputValue}.xlsx`);
};

export default ExcelGenerator;