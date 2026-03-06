// 라우팅 = 사용자의 요청(URI+METHOD)
//          + Service
//          + 응답(view or Date)
// const express = require("express").Router(); 교수님 코드
// const router = express.Router(); 교수님 코드
const router = require("express").Router();
//제공할 서비스 객체
const userService = require("../services/user_service.js");

//전체조회 | URL(/users) + METHOD(GET)
router.get(`/users`, async (req, res) => {
  let result = await userService.findAll();
  res.send(result);
});

//건별조회 | URL(/users/:no) + METHOD(GET)
router.get(`/users/:no`, async (req, res) => {
  let target = req.params.no;
  let result = await userService.findInfoByNo(target);
  res.send(result);
  // res.end; //응답을 아예 끊어내는 것 => 데이터를 더이상 보낼 게 없다.
});

//등록 | URL(/users) + METHOD(POST)
router.post(`/users`, async (req, res) => {
  let target = req.body;
  let result = await userService.createInfo(target);
  res.send(result);
});

//수정 | URL(/users/:no) + METHOD(PUT)
router.put(`/users/:no`, async (req, res) => {
  let userNo = req.params.no;
  let target = req.body;
  let result = await userService.modifyInfo(userNo, target);
  res.send(result);
});

//삭제 | URL(/users/:no) + METHOD(DELETE)

module.exports = router; //exports 다음 코드 입력하면 안먹음 / 끝.
