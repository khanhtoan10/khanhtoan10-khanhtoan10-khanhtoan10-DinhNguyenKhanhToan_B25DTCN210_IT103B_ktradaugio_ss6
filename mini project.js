let attempts = 0;
let isAuthenticated = false;

while (attempts < 3) {
    let username = prompt("HỆ THỐNG BẢO MẬT\nNhập tài khoản:");
    let password = prompt("Nhập mật khẩu:");

    if (username === "admin" && password === "12345") {
        alert("Đăng nhập thành công! Chào mừng Thủ thư.");
        isAuthenticated = true;
        break;
    } else {
        attempts++;
        alert(`Thông tin sai! Bạn còn ${3 - attempts} lần thử.`);
    }
}

if (!isAuthenticated) {
    console.log("Tài khoản đã bị khóa. Vui lòng liên hệ quản trị viên.");
} else {
    let libraries = ["Toán", "Văn", "Anh"];
    let isRunning = true;

    while (isRunning) {
        let menu = `--- MENU HỆ THỐNG THƯ VIỆN ---
1. Nhập thêm lô sách mới
2. Hiển thị danh sách sách
3. Tìm kiếm sách
4. Cập nhật tên sách
5. Đảo ngược thứ tự kệ sách
6. Nhập kho từ nguồn khác
7. Thoát chương trình
---------------------------
Mời bạn chọn chức năng (1-7):`;

        let choice = prompt(menu);

        switch (choice) {
            case "1":
                let inputString = prompt("Nhập tên các loại sách, phân cách bằng dấu phẩy (Ví dụ: Sử,Địa,Lý):");
                if (inputString) {
                    let newBatch = inputString.split(",");
                    libraries = libraries.concat(newBatch);
                    console.log(`Đã thêm ${newBatch.length} cuốn sách vào kho.`);
                }
                break;

            case "2":
                console.log("--- DANH SÁCH SÁCH TRONG KHO ---");
                if (libraries.length === 0) {
                    console.log("Kho trống.");
                } else {
                    for (let i in libraries) {
                        console.log(`${Number(i) + 1}. ${libraries[i]}`);
                    }
                }
                break;

            case "3":
                let searchName = prompt("Nhập tên sách chính xác cần tìm:");
                if (libraries.includes(searchName)) {
                    let index = libraries.indexOf(searchName);
                    console.log(`Sách [${searchName}] được tìm thấy tại vị trí index: ${index}`);
                } else {
                    console.log("Không tìm thấy sách trong kho.");
                }
                break;

            case "4":
                let oldBook = prompt("Nhập tên sách cần chỉnh sửa:");
                let findIndex = libraries.indexOf(oldBook);
                
                if (findIndex !== -1) {
                    let newName = prompt(`Tìm thấy sách! Nhập tên mới cho cuốn "${oldBook}":`);
                    libraries[findIndex] = newName;
                    console.log("Cập nhật tên sách thành công.");
                } else {
                    console.log("Lỗi: Sách không tồn tại để chỉnh sửa.");
                }
                break;

            case "5":
                libraries.reverse();
                console.log("--- KỆ SÁCH SAU KHI ĐẢO NGƯỢC ---");
                for (let j = 0; j < libraries.length; j++) {
                    console.log(`Index ${j}: ${libraries[j]}`);
                }
                break;

            case "6":
                let externalSource = ["Sách Kỹ Năng", "Truyện Tranh"];
                libraries = libraries.concat(externalSource);
                console.log("Đã gộp kho sách từ chi nhánh khác thành công.");
                console.log("Danh sách sau khi gộp: " + libraries.join(" - "));
                break;

            case "7":
                console.log("Cảm ơn bạn đã sử dụng hệ thống. Hẹn gặp lại!");
                isRunning = false;
                break;

            default:
                alert("Lựa chọn không hợp lệ. Vui lòng chọn từ 1 đến 7.");
                break;
        }
    }
}