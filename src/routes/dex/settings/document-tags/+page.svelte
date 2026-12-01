<script>
    import { page } from '$app/state';
    import Table from '$lib/components/Table.svelte';
    import App from '$lib/assets/js/bootstrap';
    import { Alert } from '$lib/stores/alert';
    import { goto } from '$app/navigation';
    import j from '$lib/components/helper';
    import { permissions } from '$lib/stores/access';

    let { data } = $props();

    let loadingData = $state('false');
    let docTags = $state([]);

    const p = new App.ParamBuilder(page.url.searchParams);
    window.history.replaceState({}, document.title, window.location.pathname); // ensure no lingering outdated params

    let tablePage = $state(p.get('page') || 1);

    let filter = $state({
        search: p.get('search') || null,
        status: Boolean(p.get('status')) || null,
    });

    // react to changes and update params
    $effect(() => {
        p.set('page', tablePage).set('search', filter.search).set('status', filter.status);
    });

    // debounce and react to filter
    $effect(() => {
        filter.search;
        filter.status;

        const timer = setTimeout(() => {
            refreshTable();
        }, 300);

        return () => clearTimeout(timer);
    });

    async function refreshTable() {
        loadingData = true;

        try {
            const result = await App.API.post('/dex/settings/document-tags', {
                filter: filter,
            });

            const data = result.data.data;

            if (result.data.success) {
                docTags = data;
            } else {
                Alert.show('error', 'Request failed.', result.data.error_code);
            }
        } catch (err) {
            Alert.show('error', 'Bad request.', err.message);
        } finally {
            loadingData = false;
        }
    }

    function resetFilter() {
        filter = {
            search: null,
            status: null,
        };
        tablePage = 1;
    }
</script>

<j.Row>
    <j.Col>
        <nav style="--bs-breadcrumb-divider: '>';">
            <ol class="breadcrumb">
                <li class="breadcrumb-item small"><a href="/dex">DEx</a></li>
                <li class="breadcrumb-item small active">(Settings) Document Tags</li>
            </ol>
        </nav>
    </j.Col>
    <j.Col auto>
        {#if $permissions.includes('SET.DOCTAGS_CREATE')}
            <a class="btn btn-primary btn-sm px-3" href={page.url.pathname + `/add${p.toString()}`}><i class="bi bi-plus-lg me-2"></i>Add</a>
        {/if}
    </j.Col>
</j.Row>
<j.Row endy>
    <j.Col>
        <label for="docmngtMyDocumentsSearchInput" class="small text-muted ms-1">Search</label>
        <input bind:value={filter.search} type="text" class="form-control form-control-sm" placeholder="Search by name..." id="docmngtMyDocumentsSearchInput" />
    </j.Col>
    <j.Col auto>
        <label for="docmngtMyDocumentsStatusDropdown" class="small text-muted ms-1">Status</label>
        <select bind:value={filter.status} class="form-select form-select-sm" id="docmngtMyDocumentsStatusDropdown">
            <option value={null} selected>All</option>
            <option value={true}>Active</option>
            <option value={false}>Inactive</option>
        </select>
    </j.Col>
    <j.Col auto>
        <button onclick={resetFilter} type="button" class="btn btn-outline-primary btn-sm px-3" id="docmngtMyDocumentsResetButton">Reset</button>
    </j.Col>
</j.Row>
<j.Card>
    {#if loadingData}
        <div class="d-flex justify-content-center p-4">
            <div class="spinner-border text-primary" role="status"></div>
        </div>
    {:else}
        <Table data={docTags} enableTotalCount enablePagination pageSize="10" bind:currentPage={tablePage}>
            <div slot="row" let:item class="row border-bottom custom-row small">
                <div class="col">
                    <div>
                        <span class="text-muted me-2">Tag:</span>
                        {#if $permissions.includes('SET.DOCTAGS_VIEW')}
                            <strong
                                class="custom-link"
                                onclick={() => {
                                    goto(page.url.pathname + `/view/${item.id}${p.toString()}`);
                                }}
                                >{item.name}
                            </strong>
                        {:else}
                            <strong>{item.name}</strong>
                        {/if}
                        <i class="bi bi-tag-fill ms-2" style="color: {item.color}"></i>
                    </div>
                    <div>
                        {#if $permissions.includes('SET.DOCTAGS_EDIT')}
                            <span
                                class="text-info custom-link"
                                onclick={() => {
                                    goto(page.url.pathname + `/edit/${item.id}${p.toString()}`);
                                }}
                            >
                                Edit
                            </span>
                        {/if}
                    </div>
                </div>
                <div class="col">
                    <div>
                        <span class="text-muted me-2">Status:</span>
                        <span class="badge bg-{item.is_active == true ? 'success' : 'danger'}">{item.is_active == true ? 'Active' : 'Inactive'}</span>
                    </div>
                    <div>
                        <span class="text-muted me-2">Office:</span>
                        <span>{item.office.short_name}</span>
                    </div>
                </div>
            </div>
        </Table>
    {/if}
</j.Card>
