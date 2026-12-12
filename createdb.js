const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/quandb');

const userSchema = new mongoose.Schema({
  name: String,
  age: Number
});

const user = mongoose.model('user', userSchema);

const createUsers = async () => {
  try {
    await user.create([
      { name: 'le', age: 41 },
      { name: 'the', age: 22 }
    ]);
    console.log('Thêm dữ liệu thành công');
  } catch (err) {
    console.log(err);
  } finally {
    await mongoose.connection.close();
  }
};

createUsers();