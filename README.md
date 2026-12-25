# TH02 – ỨNG DỤNG REACT NATIVE SỬ DỤNG REST API

## 1. Giới thiệu

Xây dựng ứng dụng React Native bằng Expo để lấy dữ liệu từ REST API và hiển thị danh sách trên điện thoại.

Ứng dụng sử dụng API JSONPlaceholder để lấy dữ liệu bài viết mẫu, hỗ trợ tìm kiếm, hiển thị trạng thái tải dữ liệu và xử lý lỗi kết nối.

## 2. Công nghệ sử dụng

- React Native
- Expo
- JavaScript
- REST API
- Fetch API
- FlatList
- React Hooks (`useState`, `useEffect`, `useCallback`)

## 3. Các chức năng đã thực hiện

- Lấy dữ liệu từ REST API.
- Hiển thị danh sách bằng FlatList.
- Hiển thị trạng thái Loading khi tải dữ liệu.
- Tìm kiếm dữ liệu bằng TextInput.
- Thông báo khi không tìm thấy kết quả.
- Xử lý lỗi khi mất kết nối Internet.
- Có nút thử tải lại dữ liệu.
- Giao diện hiển thị trên điện thoại.

## 4. Cấu trúc thư mục

```text
th02-course-api/
│
├── App.js
├── index.js
├── app.json
├── package.json
├── README.md
│
├── src/
 ├── api/
     └── coursesApi.js
   
 └── components/
     └── CourseCard.js



## 5. API sử dụng

Địa chỉ API:

https://jsonplaceholder.typicode.com/posts?_limit=24

Dữ liệu sử dụng:
- `id`: Mã bài viết.
- `title`: Tiêu đề bài viết.
- `body`: Nội dung bài viết.

## 6. HƯỚNG DẪN CÀI ĐẶT VÀ CHẠY ỨNG DỤNG TRÊN ĐIỆN THOẠI

### 6.1. Yêu cầu trước khi chạy

- Máy tính đã cài Node.js.
- Đã cài Visual Studio Code.
- Điện thoại Android đã cài ứng dụng Expo Go.
- Máy tính và điện thoại có kết nối Internet.
- Đã tải mã nguồn dự án về máy tính.

### 6.2. Cài đặt thư viện cho dự án

**Bước 1:** Mở thư mục `th02-course-api` bằng Visual Studio Code.

**Bước 2:** Mở Terminal bằng tổ hợp phím `Ctrl + ``.

**Bước 3:** Chạy lệnh cài đặt thư viện:

```bash
npm install
```

Chờ quá trình cài đặt hoàn tất.

### 6.3. Khởi động ứng dụng và tạo mã QR

**Bước 1:** Trong Terminal, nhập lệnh:

```bash
npx expo start --tunnel -c
```

**Bước 2:** Chờ Expo khởi động Metro Bundler.

**Bước 3:** Sau khi khởi động thành công, Terminal sẽ hiển thị mã QR.

<img width="571" height="591" alt="image" src="https://github.com/user-attachments/assets/12cad764-58f8-48f2-ab38-ff444b6d43c1" />

### 6.4. Cài đặt Expo Go trên điện thoại

**Bước 1:** Mở CH Play trên điện thoại Android.

**Bước 2:** Tìm kiếm ứng dụng `Expo Go`.

**Bước 3:** Nhấn Cài đặt và chờ ứng dụng cài đặt hoàn tất.

### 6.5. Quét mã QR để chạy ứng dụng

**Bước 1:** Mở ứng dụng Expo Go trên điện thoại.

**Bước 2:** Chọn chức năng quét mã QR.

**Bước 3:** Dùng camera điện thoại quét mã QR đang hiển thị trong Terminal của Visual Studio Code.

**Bước 4:** Chờ Expo Go tải ứng dụng.

**Bước 5:** Khi tải hoàn tất, ứng dụng TH02 sẽ hiển thị trên điện thoại.

### 6.6. Kiểm tra ứng dụng sau khi chạy

Sau khi mở ứng dụng, thực hiện kiểm tra:

1. Kiểm tra danh sách dữ liệu được tải từ REST API.
2. Nhập từ khóa vào ô tìm kiếm.
3. Nhập từ khóa không tồn tại để kiểm tra thông báo không có kết quả.
4. Tắt Internet và thử tải lại để kiểm tra xử lý lỗi.
5. Bật lại Internet và nhấn thử lại để kiểm tra tải dữ liệu thành công.

### 6.7. Một số lỗi thường gặp

| Lỗi | Cách xử lý |
|---|---|
| Không hiện mã QR | Chạy lại `npx expo start --tunnel -c` |
| Điện thoại không quét được QR | Kiểm tra camera và kết nối Internet |
| Ứng dụng không tải được | Kiểm tra Internet và khởi động lại Expo |
| Không tìm thấy module | Kiểm tra đường dẫn file và chạy `npm install` |
| Ứng dụng báo lỗi kết nối API | Kiểm tra Internet và thử tải lại |

### 6.8. Kết quả

Ứng dụng được khởi chạy trên điện thoại Android thông qua Expo Go bằng cách quét mã QR do Expo tạo ra. Sau khi mở thành công, người dùng có thể xem danh sách dữ liệu, tìm kiếm và kiểm tra các chức năng của ứng dụng.
## 7. Hình ảnh minh chứng

### 7.1. Giao diện danh sách dữ liệu

<img width="1290" height="2796" alt="image" src="https://github.com/user-attachments/assets/2f91e7cb-c8d5-445c-be50-afcb9bc42060" />


### 7.2. Chức năng tìm kiếm

<img width="1290" height="2796" alt="image" src="https://github.com/user-attachments/assets/3348fdd5-ef64-44c3-b763-945243616667" />


### 7.3. Trường hợp không có kết quả

<img width="1290" height="2796" alt="image" src="https://github.com/user-attachments/assets/5575e38b-4590-4987-89a4-bcef40be377e" />



### 7.5. Xử lý lỗi kết nối Internet

<img width="1290" height="2796" alt="image" src="https://github.com/user-attachments/assets/f0df8d38-e978-4bf5-b4d9-6024bb9bff04" />


### 7.6. Thử tải lại dữ liệu

<img width="1290" height="2796" alt="image" src="https://github.com/user-attachments/assets/bdbd08be-f68b-4d72-9886-975701e6e193" />



## 8. Ghi chú quá trình học tập

Trong quá trình thực hiện bài tập, em gặp lỗi ứng dụng không tìm thấy file `CourseCard.js`.

Em đã hỏi PLAI để tìm hiểu nguyên nhân và nhận được gợi ý kiểm tra đường dẫn import, tên file và cấu trúc thư mục. Sau đó, em tự kiểm tra thư mục dự án, tạo đúng thư mục `src/components` và bổ sung file `CourseCard.js`. Cuối cùng, em chạy lại ứng dụng để kiểm tra.

Qua bài thực hành, em hiểu thêm cách sử dụng REST API, Fetch API, FlatList và cách xử lý lỗi trong React Native.

## 9. Kết luận
Trong quá trình thực hiện bài tập, em gặp lỗi ứng dụng không tìm thấy file `CourseCard.js`. Em đã hỏi PLAI và được gợi ý kiểm tra đường dẫn import và cấu trúc thư mục. Sau đó, em tự kiểm tra, tạo đúng thư mục `src/components`, bổ sung file `CourseCard.js` và chạy lại ứng dụng. Qua đó, em hiểu hơn cách tổ chức thư mục và sửa lỗi trong React Native.
