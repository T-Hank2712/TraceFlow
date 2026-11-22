import { isApiError } from '@/shared/api/api-error';

type ErrorPresentation = {
    title: string;
    message: string;
};

export function getErrorPresentation(error: unknown): ErrorPresentation {
    if (!isApiError(error)) {
        return {
            title: 'Không thể tải trang',
            message:
                'Đã xảy ra lỗi không mong muốn. Vui lòng thử lại sau.',
        };
    }

    switch (error.status) {
        case 0:
            return {
                title: 'Không thể kết nối',
                message:
                    'Không thể kết nối tới hệ thống. Kiểm tra kết nối mạng rồi thử lại.',
            };

        case 400:
            return {
                title: 'Dữ liệu không hợp lệ',
                message:
                    'Yêu cầu không hợp lệ. Vui lòng kiểm tra lại thông tin và thử lại.',
            };

        case 401:
            return {
                title: 'Phiên đăng nhập không hợp lệ',
                message:
                    'Bạn cần đăng nhập để tiếp tục sử dụng chức năng này.',
            };

        case 403:
            return {
                title: 'Không có quyền truy cập',
                message:
                    'Tài khoản của bạn không có quyền thực hiện thao tác này.',
            };

        case 404:
            return {
                title: 'Không tìm thấy dữ liệu',
                message:
                    'Dữ liệu bạn yêu cầu không tồn tại, đã bị xóa hoặc không còn khả dụng.',
            };

        case 409:
            return {
                title: 'Dữ liệu đang xung đột',
                message:
                    'Dữ liệu đã thay đổi hoặc đang ở trạng thái không thể thực hiện thao tác này.',
            };

        default:
            return {
                title: 'Hệ thống đang gặp sự cố',
                message:
                    'Không thể hoàn tất yêu cầu lúc này. Vui lòng thử lại sau.',
            };
    }
}