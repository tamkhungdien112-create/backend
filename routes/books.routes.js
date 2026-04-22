const express=require('express'); 
const router=express.Router();
const BookModel=require('../models/Bookdatabase.model');//dòng này là dùng để lấy model từ file Book.model.js qua dùng(dataa)
//import file bookvalidator qua đây
 const {creatbook,updatebook,handlevalidationerros,idvalidator}=require("../validators/book.validatir")
router.post('/',
    creatbook,//lấy từ file book validator bước ni xong nên cần next
    handlevalidationerros//lấy kết quả của createbook từ file boodvalidator bước ni xong nên cần next
    ,async(req,res)=>{//xóa chữ book ở đây vì file indes.js có app.use('/book',booksRoutes); r
    try{
         const newBook=await BookModel.create(req.body)//body ni là để điền thông tin bên postman á kiểu điền title:spider giống tạo object á
    //req.body = dữ liệu gửi lên postman nên phải req và điền trong tab Body của Postman
    //Dạng JSON giống tạo object: { "title": "Spider" }
    //Server nhận qua req.body.title = "Spider" 
    /*
    Nếu có body và k có body
    +không có body
    // Không có body - tự tạo data trong code
app.get('/books', (req, res) => {
   const books = [ tự tạo
       { title: "Harry Potter", price: 100 },
       { title: "Spider Man", price: 200 }
   ]
   res.json(books)
})
   +có body
   // Có body - lấy data từ client gửi lên
app.post('/books', (req, res) => {
   console.log(req.body) //body lấy từ Postman 
   res.json(req.body)
   //cón dòng res.json(res.body) là
})
    */
   console.log(req.body)//dùng để xem dữ liệu nhận vào nên phải dùng req
    res.status(201).json(newBook)
    //Tạo thì trả object mới tạo vì cần dùng tiếp(json(newbook)) nên nó khác delete
    //giải thích dòng res.status là 201 là thành công 
    //còn res.json là thứ tự các bước:
    //Bước 1 - BE viết API như ở trên
    // bước 2:Postman điền body → gửi lên BE
    //bước 3:BE nhận → xử lý
    //bước 4:BE trả kết quả về Postman
    //bước 5:Postman hiển thị kết quả và api đúng, nếu sai là postman báo lỗi 404
    //cứ thấy bên postman hiện dữ liệu đúng là api sẽ đúng và fe dùng đc api
    }catch(e){
     res.status(400).json({message:"lỗi không tìm thấy book"})
    }
})
// để lấy dữ liệu in ra màn hình thfi dùng get
router.get('/',async(req,res)=>{
try{
    const booklist=await BookModel.find()
    //find() = tìm và lấy tất cả dữ liệu trong postman mà khi nhập vào nó lưu vào monggodb á và hiển thị hết dữ liệu json ra màn hình
    res.status(200).json(booklist)
}catch(e){
  res.status(400).json({message:"Lỗi lấy dữ liễu"})
}
})
//lấy sách theo id
router.get('/:id',idvalidator,handlevalidationerros,async(req,res)=>{
    try{
      const FindIdBook=await BookModel.findById(req.params.id)
      if(!FindIdBook){
         return  res.status(404).json({message:"Book đã bị xóa rồi nên không tồn tại"})
      }
      res.status(200).json(FindIdBook)
    }catch(e){
         res.status(400).json({message:"Lỗi lấy dữ liễu"})
    }
})
// giờ tới xóa dữ liệu
router.delete('/:id',idvalidator,handlevalidationerros,async(req,res)=>{
    try{
       const removebook=await BookModel.findByIdAndDelete(req.params.id)
       if(!removebook){
       return res.status(404).json({message:"Book đã bị xóa rồi nên không tồn tại"})
       }
       res.status(200).json({message:"Đã xóa thành công"})
       //Xóa thì chỉ cần báo thành công nên hay trả message.
    }catch(e){
         res.status(400).json({message:"Không xóa được dữ liệu"})
    }
})
//giờ tới cập nhật put/pacht
//put là cập nhập toàn bộ object
//là nó đổi cả name và giá và năm đổi hết tất cả trong object
//patch là cập nhật theo 1 phần kiểu giống cập nhật theo id á
//là đổi một cái đỏi name thôi hoặc đổi 1 cái là giá thôi k đổi đc name
router.put('/:id',
    idvalidator,
    updatebook,//lấy kết quả từ updatebook
    handlevalidationerros
    ,async(req,res)=>{
    try{
       const updatfullbook= await BookModel.findByIdAndUpdate(req.params.id,req.body,{new:true})
       if(!updatfullbook){
          return res.status(404).json({message:"book không tồn tại"})
       }
       res.status(200).json({message:"Cập nhật thành công"})
       /*
      + id
Lấy id từ URL.
Ví dụ route:
app.put('/book/:id', ...)
Nếu Postman gọi:
PUT /book/123
thì:
      + req.params.id = "123"
👉 Nghĩa là cập nhật sách có id = 123
2️⃣ req.body
Là dữ liệu mới gửi từ Postman tab Body.
Ví dụ gửi:
{
  "title":"Batman",
  "price":200
}
thì:
req.body = {
  title:"Batman",
  price:200
}
👉 Đây là dữ liệu cần cập nhật.
3️⃣  + { new: true }
Đây là object options.
{ new: true }
Nghĩa là:
👉 Sau khi update xong, trả về dữ liệu mới
       */
    }catch(e){
         res.status(400).json({message:"Cập nhật toàn phần thất bại"})
    }
})
/*
app có các method để tạo API:
app.get() → lấy dữ liệu(in ra, hiển thị)
app.post() → tạo mới
app.put() → cập nhật
app.delete() → xóa
app.listen() → khởi động server lắng nghe port
còn app.use là
app.use(express.json()) = cho phép server đọc được dữ liệu JSON gửi lên
nó phải xử lý cái ni trc r mới bước vào xử lý get,post,put,delete
Request đến
    ↓
app.use()  ← vào cổng trước
    ↓
app.get/post/put/delete  ← mới vào phòng
Giống như:
Vào tòa nhà → qua bảo vệ (app.use) → mới lên phòng (app.get/post...)
*/
// app.use(express.json());
// app.get('/users',(req,res)=>{//cú pháp get(đường dẫn (req,res))
//     ///users chỉ là tên đường dẫn thôi, ai cũng vào được
//   const users=['Jonh','Jame','Bob']//đây là req là gửi yêu cầu lên sever xửa lý
//   res.json({users:users});//đây là res sever trả về kết quả và hiển thị ra dạng json
// })
// app.get('/admin',(req,res)=>{
//     const admin=['Win'];
//     res.json(admin);//backend trả về kết quả json
// })
module.exports=router;//dòng này cho phép file index.js lấy router từ file book.routes.js qua dùng.