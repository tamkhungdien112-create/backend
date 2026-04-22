//file bookvalidator là file để kiểm tra validator là {body,validator} á
//import 
const {body,validationResult,param}=require('express-validator'); //dòng này là dùng để kiểm tra dữ liệu nhập vào có hợp lệ không
/*
//body là dùng để kiểm tra dữ liệu nhập vào có hợp lệ không
//validation là  lấy kết quả kiểm tra
//ví dụ
/*
body('email').isEmail()
      ↓
kiểm tra "abc" có phải email không?
      ↓
nhét kết quả vào req
      ↓
validationResult(req) lấy kết quả ra

 body → kiểm tra
body('email').isEmail()
// validationResult → lấy kết quả
const errors = validationResult(req)
// errors → dùng kết quả
if (!errors.isEmpty()) {
  return res.json({ errors: errors.array() })
}
*/
//ni là post body
 const creatbook= [//cho mảng kiểm tra được nhiều field:name,price,year đồ á nếu k có mảng là chỉ đc kiểm tra 1 cái thôi
    body('nambook').notEmpty().//rỗng
    withMessage('name không được để trống'),//ni là lời nhắn
] 
//update body
const updatebook= [
    body("price").optional().isFloat({min:1,max:1000})
]
/*
- optional là ưng ghi(price) bên postman cũng cập nhật đc k ưng ghi(price) bên postman cũng cập nhật đc 
- nếu không có optional mà xóa price bên postman là nó lỗi
gửi lên:
{
"nambook": "ma"
}
→ không có price → bỏ qua ✅
→ cập nhật thành công!
*/


 
//ni là validator update
const handlevalidationerros=(req,res,next)=>{
    //lấy kết quả từ body để in ra 
    const update=validationResult(req)
        if (!update.isEmpty()) {
            return res.status(400).json({ errors: update.array() })//.array() = chuyển lỗi thành danh sách object cho dễ hiển thị ra Postman và dễ đọc! 😄
          }
          next()//dùng next để chuyển qua từng bước ví dụ bên file router.js
          /*
          router.post('/:id',
    creatbook,              // Bước 1: chạy xong → next() → qua bước 2
    handlevalidationerros,  // Bước 2: chạy xong → next() → qua bước 3
    async(req,res)=>{}      // Bước 3: controller, xử lý xong → trả kết quả
)
          */
       
            /*
                res.json({ errors: errors.array() }) 
                khi nhập nambook=""thì 
// postman hiện
{ errors(ni lấy từ (error:)): [ { msg: "name không được để trống" } ] }
                */
}
//tạo idvalidator
const idvalidator=[param("id").isMongoId().withMessage("id book k có sẵn")]
/*
[param("id").isMongoId().withMessage("Invalid book ID")]
      ↑           ↑                ↑
  lấy id      kiểm tra         nếu sai
  từ URL      có đúng          báo lỗi
  /:id        MongoDB ID       này
              không
Ví dụ thực tế
✅ Đúng:
DELETE /books/64f1a2b3c4d5e6f7a8b9c0d1  ← đúng MongoDB ID
→ param cho qua → vào database xóa

❌ Sai:
DELETE /books/xin-chao  ← không phải MongoDB ID
→ param chặn lại → báo "Invalid book ID"
→ không vào database luôn!
param("id") giống bảo vệ cổng, kiểm tra id trên URL có hợp lệ không trước khi cho vào database!

*/
//export ra
module.exports={
    creatbook,
    updatebook,
    idvalidator,
    handlevalidationerros
}