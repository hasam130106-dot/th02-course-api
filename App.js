import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native';

import { fetchCourses } from './src/api/coursesApi';
import CourseCard from './src/components/CourseCard';

export default function App() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  // Hàm tải dữ liệu từ API
  const loadCourses = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const data = await fetchCourses();
      setCourses(data);
    } catch (err) {
      setError(err.message || 'Đã xảy ra lỗi khi tải dữ liệu!');
    } finally {
      setLoading(false);
    }
  }, []);

  // Tự động tải dữ liệu khi mở ứng dụng
  useEffect(() => {
    loadCourses();
  }, [loadCourses]);

  // Lọc danh sách theo nội dung tìm kiếm
  const filteredCourses = courses.filter((course) => {
    const keyword = search.toLowerCase().trim();

    return (
      course.title.toLowerCase().includes(keyword) ||
      course.body.toLowerCase().includes(keyword)
    );
  });

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#2563EB" barStyle="light-content" />

      {/* Tiêu đề */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          DANH SÁCH KHÓA HỌC
        </Text>

        <Text style={styles.headerSubtitle}>
          Dữ liệu được tải từ REST API
        </Text>
      </View>

      {/* Ô tìm kiếm */}
      <View style={styles.searchBox}>
        <TextInput
          style={styles.searchInput}
          placeholder="Tìm kiếm khóa học..."
          placeholderTextColor="#9CA3AF"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* Số lượng kết quả */}
      {!loading && !error && (
        <Text style={styles.resultText}>
          Tìm thấy {filteredCourses.length} kết quả
        </Text>
      )}

      {/* Đang tải dữ liệu lần đầu */}
      {loading && courses.length === 0 ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#2563EB" />

          <Text style={styles.message}>
            Đang tải dữ liệu...
          </Text>
        </View>
      ) : error && courses.length === 0 ? (
        /* Thông báo lỗi */
        <View style={styles.center}>
          <Text style={styles.errorTitle}>
            Không thể tải dữ liệu!
          </Text>

          <Text style={styles.errorMessage}>
            {error}
          </Text>

          <TouchableOpacity
            style={styles.retryButton}
            onPress={loadCourses}
          >
            <Text style={styles.retryText}>
              Thử lại
            </Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          {/* Lỗi khi tải lại nhưng vẫn còn dữ liệu cũ */}
          {error !== '' && (
            <View style={styles.errorBanner}>
              <Text style={styles.errorBannerText}>
                {error}
              </Text>

              <TouchableOpacity onPress={loadCourses}>
                <Text style={styles.retryLink}>
                  Thử lại
                </Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Hiển thị danh sách */}
          {loading && courses.length > 0 && (
            <ActivityIndicator
              size="small"
              color="#2563EB"
              style={styles.smallLoader}
            />
          )}

          {filteredCourses.length === 0 ? (
            <View style={styles.center}>
              <Text style={styles.emptyText}>
                Không tìm thấy kết quả phù hợp!
              </Text>
            </View>
          ) : (
            <FlatList
              data={filteredCourses}
              keyExtractor={(item) => item.id.toString()}
              renderItem={({ item }) => (
                <CourseCard course={item} />
              )}
              contentContainerStyle={styles.list}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
            />
          )}

          {/* Nút tải lại */}
          <TouchableOpacity
            style={styles.reloadButton}
            onPress={loadCourses}
            disabled={loading}
          >
            <Text style={styles.reloadText}>
              {loading ? 'Đang tải...' : 'Tải lại dữ liệu'}
            </Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F6FB',
  },

  header: {
    backgroundColor: '#2563EB',
    paddingTop: 50,
    paddingBottom: 24,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 22,
    borderBottomRightRadius: 22,
  },

  headerTitle: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: 'bold',
  },

  headerSubtitle: {
    color: '#DBEAFE',
    fontSize: 13,
    marginTop: 7,
  },

  searchBox: {
    margin: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },

  searchInput: {
    height: 48,
    paddingHorizontal: 15,
    color: '#111827',
    fontSize: 14,
  },

  resultText: {
    marginHorizontal: 18,
    marginBottom: 12,
    color: '#6B7280',
    fontSize: 13,
  },

  list: {
    paddingHorizontal: 16,
    paddingBottom: 15,
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },

  message: {
    color: '#6B7280',
    marginTop: 12,
    fontSize: 14,
  },

  errorTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#DC2626',
    marginBottom: 10,
  },

  errorMessage: {
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 20,
  },

  retryButton: {
    backgroundColor: '#2563EB',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 10,
  },

  retryText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  emptyText: {
    color: '#6B7280',
    fontSize: 15,
    textAlign: 'center',
  },

  reloadButton: {
    backgroundColor: '#2563EB',
    marginHorizontal: 16,
    marginBottom: 12,
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
  },

  reloadText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },

  errorBanner: {
    backgroundColor: '#FEE2E2',
    marginHorizontal: 16,
    marginBottom: 12,
    padding: 12,
    borderRadius: 10,
  },

  errorBannerText: {
    color: '#B91C1C',
    marginBottom: 6,
  },

  retryLink: {
    color: '#1D4ED8',
    fontWeight: 'bold',
  },

  smallLoader: {
    marginBottom: 10,
  },
});