const mongodb=require('mongoose');//phải khai báo thêm bên file này vì router nó chỉ chứa đường dẫn k chứa database
const BookSchema=mongodb.Schema({
    nambook:{//định nghĩa trường để bên bookman hiện dữ liệu khi điền thông tin body
         type:String,//kiểu dữ liệu
         required:true //có require bắt buôc phải có vì nếu bên postman k có chữ nambooke là nó báo lỗi k cho lưu vào database
    },
    price:{
         type:Number,
         required:true
    }
})
module.exports=mongodb.model("Book",BookSchema);//dòng này là dùng để export model từ file này qua file index.js để sử dụng