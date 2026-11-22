import type { ErrorComponentProps } from '@tanstack/react-router';
import { useNavigate } from '@tanstack/react-router';

import { getErrorPresentation } from '@/shared/errors/error-presentation';
import { ErrorState } from '@/shared/components/states/error-state';
import { PageContainer } from '@/shared/components/layout/page-container';
import { Button } from '@/shared/components/ui/button';

export function RouteErrorState({
    error,
    reset,
}: ErrorComponentProps) {
    const navigate = useNavigate();
    const presentation = getErrorPresentation(error);

    return (
        <PageContainer>
            <ErrorState
                className="mt-8"
                title={presentation.title}
                message={presentation.message}
                onRetry={reset}
                action={
                    <Button
                        variant="outline"
                        onClick={() => navigate({ to: '/' })}
                    >
                        Về trang chủ
                    </Button>
                }
            />
        </PageContainer>
    );
}