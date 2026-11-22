import { useNavigate } from '@tanstack/react-router';
import { FileQuestion } from 'lucide-react';

import { PageContainer } from '@/shared/components/layout/page-container';
import { EmptyState } from '@/shared/components/states/empty-state';
import { Button } from '@/shared/components/ui/button';

export function NotFoundState() {
    const navigate = useNavigate();

    return (
        <PageContainer>
            <EmptyState
                className="mt-8"
                icon={<FileQuestion className="size-8" />}
                title="Không tìm thấy trang"
                description="Đường dẫn bạn yêu cầu không tồn tại hoặc không còn khả dụng."
                action={
                    <Button onClick={() => navigate({ to: '/' })}>
                        Về trang chủ
                    </Button>
                }
            />
        </PageContainer>
    );
}