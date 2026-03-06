//table : t_users
//MYSQL에서 쿼리가 실행되는지 확인해보고 컬럼별로 줄바꿈해서 작성
//자바스크립트랑 언어가 달라서 분리 => 유지보수용

//전체조회
const selectAllUser = `
SELECT user_no,
	     user_id,
       user_name,
       user_gender,
       user_age,
       join_date
FROM t_users
ORDER BY user_no;`;

//건별조회
const selectUserByNo = `
SELECT user_no,
	     user_id,
       user_pwd,
       user_name,
       user_gender,
       user_age,
       join_date
FROM t_users
WHERE user_no = ?;`;

//등록
const insertUser = `
INSERT INTO t_users (user_id, user_pwd, user_name, user_gender, user_age, join_date)
VALUES (?, ?, ?, ?, ?, ?)`; //배열, 기본값을 가져야 함.

//수정 & 2개의 값을 가지는 배열, [{객체(컬럼명:값)}, 기본값]
//{user_id : 'hong', user_pwd : '1234'} | user_id = 'hong', user_pwd = '1234'
const updateUser = `
UPDATE t_users
SET ?
WHERE user_no = ?`;

//삭제
const deleteUser = ``;

module.exports = {
  selectAllUser,
  selectUserByNo,
  insertUser,
  updateUser,
  deleteUser,
};
