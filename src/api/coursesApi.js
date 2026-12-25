const API_URL = 'https://jsonplaceholder.typicode.com/posts?_limit=24';

export const fetchCourses = async () => {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error('Không thể kết nối đến máy chủ!');
  }

  const data = await response.json();

  if (!Array.isArray(data)) {
    throw new Error('Dữ liệu nhận được không hợp lệ!');
  }

  return data.map((item) => ({
    id: item.id,
    title: item.title,
    body: item.body,
  }));
};