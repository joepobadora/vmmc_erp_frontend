import App from '$lib/assets/js/bootstrap';

export async function load({ params }) {
    try {
        const documentTagResult = await App.API.get(`/admin/document-tags/${params.id}`);
        const documentTagData = documentTagResult.data.data;

        if (!documentTagResult.data.success) {
            return {
                error: documentTagResult.data.error_code,
            };
        }

        documentTagData.status = documentTagData.is_active == 1;

        return {
            documentTag: documentTagData,
        };
    } catch (err) {
        return {
            error: err.message,
        };
    }
}
