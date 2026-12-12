var express = require('express');
var router = express.Router();
const mongoose = require('mongoose');

// Kết nối tới database dbmogonodjs
mongoose.connect('mongodb://127.0.0.1:27017/dbmogonodjs');

const userSchema = new mongoose.Schema({
  name: String,
  age: Number
});

const user = mongoose.model('user', userSchema);

// Bài 6: Hiển thị danh sách người dùng
router.get('/', async function (req, res, next) {
  try {
    const userFind = await user.find();
    res.render('index', { ds: userFind });
  } catch (err) {
    next(err);
  }
});

// Bài 7: Gọi form thêm và xử lý thêm dữ liệu
router.get('/form-add', function (req, res, next) {
  res.render('form-add', {});
});

router.post('/add', async function (req, res, next) {
  try {
    await user.create(req.body);
    res.redirect('/');
  } catch (err) {
    next(err);
  }
});

// Bài 8: Xóa dữ liệu theo ID
router.get('/form-delete/:id', async function (req, res, next) {
  try {
    await user.findByIdAndDelete(req.params.id);
    res.redirect('/');
  } catch (err) {
    next(err);
  }
});

// Bài 9: Gọi form cập nhật và xử lý cập nhật dữ liệu
router.get('/form-update/:id', async function (req, res, next) {
  try {
    const userFind = await user.findById(req.params.id);
    res.render('form-update', { user: userFind });
  } catch (err) {
    next(err);
  }
});

router.post('/update', async function (req, res, next) {
  try {
    await user.findByIdAndUpdate(req.body.id, {
      name: req.body.name,
      age: req.body.age
    });
    res.redirect('/');
  } catch (err) {
    next(err);
  }
});

module.exports = router;