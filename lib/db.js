import sql from 'mssql';

const config = {
    user: 'sa', // Hoặc username của bạn
    password: 'Mật_khẩu_của_bạn',
    server: 'localhost', // Hoặc tên máy tính (Ví dụ: .\SQLEXPRESS)
    database: 'ThoiTiet',
    options: {
        encrypt: true, // Bắt buộc cho Azure hoặc nếu dùng local có SSL
        trustServerCertificate: true // Cho phép kết nối local không cần chứng chỉ
    }
};

export const poolPromise = new sql.ConnectionPool(config)
    .connect()
    .then(pool => {
        console.log('Đã kết nối thành công tới SQL Server! 🚀');
        return pool;
    })
    .catch(err => console.log('Lỗi kết nối SQL Server: ', err));