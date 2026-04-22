const express=require('express');
//import ngôn ngữ tiếng nước ngoài
const i18next=require('i18next')
const backend= require('i18next-fs-backend')
const middleware=require('i18next-http-middleware')
const app=express();//dòng 2 ni là dùng đê xử lý logic
//import database
const mongodb=require('mongoose');
//kết nối env
require('dotenv').config()
//KẾT NỐI PORT
const Post=process.env.PORT
i18next
.use(backend)
.use(middleware.LanguageDetector)
.init({
   fallbackLng:"en",
   backendL:{
      loadPath:"locales/{{lng}}.json"
   }
})
app.use(middleware.handle(i18next))
//dòng này là dùng để xử lý dữ liệu json
app.use(express.json())
// lưu ý :đọc JSON phải chạy trước router
//kết nối router
const booksRoutes=require('./routes/books.routes');
app.use('/book',booksRoutes);
/*Middleware là gì 
Middleware = người đứng cửa
Ví dụ quán ăn.
Bạn bước vào quán:
Khách vào cửa
↓
Bảo vệ kiểm tra
↓
Mới vào gặp nhân viên
👉 Bảo vệ = middleware
Nó đứng giữa.
Nhớ kỹ:
Người dùng gửi request(ví dụ như postman /thunder cilent/browser/frontend )
↓
app.use(express.json())   ← middleware chạy trước
↓
app.post('/book')         ← route chạy sau
↓
res.json(...)             ← trả kết quả
*/
app.get("/testing",async(req,res)=>{
   res.send(req.t("testing"))
 })
//kết nối database
const connectionString=process.env.CONNECTION_STRING// do mk database dễ lộ nên tạo file env đưa vào và đặt biến bên env là CONNECTION_STRING nên qua đây kết nối 
mongodb.connect(connectionString)
   .then(()=>console.log("Kết nối mongoose thành công"))
    .catch((e)=>console.log(e))
 app.listen(Post,()=>{
    console.log(`App is listen on Port:${Post}`)
})