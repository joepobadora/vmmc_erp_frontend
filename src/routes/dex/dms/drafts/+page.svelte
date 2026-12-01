<script>
    import { page } from '$app/state';
    import Table from '$lib/components/Table.svelte';
    import App from '$lib/assets/js/bootstrap';
    import { Alert } from '$lib/stores/alert';
    import { goto } from '$app/navigation';
    import j from '$lib/components/helper';
    import { permissions } from '$lib/stores/access';
    import { docStatusMap } from '$lib/stores/statusMap';

    let { data } = $props();

    let tagList = $state(data.tagList ?? []);
    let stats = $state(data.stats ?? []);

    let loadingData = $state('false');
    let drafts = $state([]);
    let tag = $state(null);

    let today = new Date();
    let firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

    const p = new App.ParamBuilder(page.url.searchParams);
    window.history.replaceState({}, document.title, window.location.pathname); // ensure no lingering outdated params

    let tablePage = $state(p.get('page') || 1);

    let filter = $state({
        start_date: p.get('start_date') || App.Format.date(firstDayOfMonth).toISODate(),
        end_date: p.get('end_date') || App.Format.date(today).toISODate(),
        search: p.get('search') || null,
        adv_search: p.get('adv_search') === 'true' || false,
        status: p.get('status') || null,
        tags: hydrateTags(p.get('tags'), tagList),
    });

    function hydrateTags(idsString, tagList) {
        if (!idsString) return [];
        const ids = idsString.split(',').map(Number);
        return tagList.filter((tag) => ids.includes(tag.id));
    }

    // react to changes and update params
    $effect(() => {
        p.set('page', tablePage)
            .set('start_date', filter.start_date)
            .set('end_date', filter.end_date)
            .set('search', filter.search)
            .set('adv_search', filter.adv_search)
            .set('status', filter.status)
            .set('tags', filter.tags.map((tag) => tag.id).join(','));
    });

    // debounce and react to filter
    $effect(() => {
        filter.start_date;
        filter.end_date;
        filter.search;
        filter.adv_search;
        filter.status;
        filter.tags;

        const timer = setTimeout(() => {
            refreshTable();
        }, 300);

        return () => clearTimeout(timer);
    });

    async function refreshTable() {
        loadingData = true;

        try {
            const result = await App.API.post('/dex/dms/drafts', {
                filter: filter,
            });

            const data = result.data.data;

            if (result.data.success) {
                drafts = data;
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
            start_date: App.Format.date(firstDayOfMonth).toISODate(),
            end_date: App.Format.date(today).toISODate(),
            search: null,
            adv_search: false,
            status: null,
            tags: [],
        };
    }

    function handleTagSelect() {
        if (!filter.tags.includes(tag)) {
            filter.tags = [...filter.tags, tag];
        }
        tag = null;
    }
    function handleTagRemove(tag) {
        filter.tags = filter.tags.filter((t) => t !== tag);
    }
</script>

<!-- controls -->
<j.Row>
    <j.Col>
        <nav style="--bs-breadcrumb-divider: '>';">
            <ol class="breadcrumb">
                <li class="breadcrumb-item small"><a href="/dex">DEx</a></li>
                <li class="breadcrumb-item small active">(Document Manager) Drafts</li>
            </ol>
        </nav>
    </j.Col>
    <j.Col auto>
        {#if $permissions.includes('DMS.DRAFTS_CREATE')}
            <div class="dropdown">
                <button class="btn btn-primary btn-sm px-3 dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false"><i class="bi bi-plus-lg me-2"></i>Create</button>
                <ul class="dropdown-menu dropdown-menu-end">
                    <li><a class="dropdown-item small" href="/dex/dms/drafts/create/file-upload"><i class="bi bi-paperclip me-2"></i>Upload a file</a></li>
                    <li><a class="dropdown-item small" href="/dex/dms/drafts/create/template"><i class="bi bi-file-earmark-text me-2"></i>Use a template</a></li>
                </ul>
            </div>
        {/if}
    </j.Col>
</j.Row>

<!-- filter  -->
<j.Row endy>
    <j.Col auto>
        <label for="from" class="small text-muted ms-1">Date from</label>
        <input bind:value={filter.start_date} type="date" class="form-control form-control-sm" id="from" placeholder="YYYY-MM-DD" />
    </j.Col>
    <j.Col auto>
        <label for="to" class="small text-muted ms-1">Date to</label>
        <input bind:value={filter.end_date} type="date" class="form-control form-control-sm" id="to" placeholder="YYYY-MM-DD" />
    </j.Col>
    <j.Col>
        <j.Row mb="0">
            <j.Col>
                <label for="docmngtMyDocumentsSearchInput" class="small text-muted ms-1">Search</label>
            </j.Col>
            <j.Col auto>
                <div class="form-check mb-0">
                    <input bind:checked={filter.adv_search} class="form-check-input" type="checkbox" id="checkDefault" />
                    <label class="form-check-label small text-muted" for="checkDefault">Advanced search</label>
                    <i title="Activates smart and full text search, also includes file contents." class="bi bi-question-circle-fill ms-1 text-primary"></i>
                </div>
            </j.Col>
        </j.Row>
        <j.RowCol mb="0">
            <input bind:value={filter.search} type="text" class="form-control form-control-sm" placeholder="Search by document no., subject, or details..." id="docmngtMyDocumentsSearchInput" />
        </j.RowCol>
    </j.Col>
    <j.Col auto>
        <label for="docmngtMyDocumentsStatusDropdown" class="small text-muted ms-1">Status</label>
        <select bind:value={filter.status} class="form-select form-select-sm" id="docmngtMyDocumentsStatusDropdown">
            <option value={null} selected>All</option>
            <option value="DOCSTATE1">Drafted</option>
            <option value="DOCSTATE2">Posted</option>
            <option value="DOCSTATE5">Reviewed</option>
            <option value="DOCSTATE7">Declined</option>
        </select>
    </j.Col>
    <j.Col auto>
        <label for="docmngtMyDocumentsStatusDropdown" class="small text-muted ms-1">Tag</label>
        <select onchange={handleTagSelect} bind:value={tag} class="form-select form-select-sm" id="docmngtMyDocumentsStatusDropdown">
            <option value={null}>All</option>
            {#each tagList as tag}
                <option value={tag}>{tag.name}</option>
            {/each}
        </select>
    </j.Col>
    <j.Col auto>
        <button onclick={resetFilter} type="button" class="btn btn-outline-primary btn-sm px-3" id="docmngtMyDocumentsResetButton">Reset</button>
    </j.Col>
</j.Row>

<div class="d-flex flex-row flex-wrap gap-2 my-3 small">
    {#each filter.tags as tag}
        <j.Tag name={tag.name} color={tag.color} onRemove={() => handleTagRemove(tag)} />
    {/each}
</div>

<j.RowCol>
    <div class="d-flex flex-column flex-sm-row flex-wrap gap-3">
        <div class="stat-card bg-white shadow-sm p-3">
            <span class="small text-muted"><i class="bi bi-file-earmark-text me-2"></i>Drafts</span>
            <h3>{stats.drafted ?? 0}</h3>
            <div class="d-flex justify-content-between">
                <span class="text-success small"><i class="bi bi-check2-circle me-2"></i>Ready to Post</span>
            </div>
        </div>

        <div class="stat-card bg-white shadow-sm p-3">
            <span class="small text-muted"><i class="bi bi-file-earmark-check me-2"></i>Posted</span>
            <h3>{stats.posted ?? 0}</h3>
            <div class="d-flex justify-content-between">
                <span class="text-success small"><i class="bi bi-check2-circle me-2"></i>For Review</span>
            </div>
        </div>

        <div class="stat-card bg-white shadow-sm p-3">
            <span class="small text-muted"><i class="bi bi-file-earmark-check me-2"></i>Reviewed</span>
            <h3>{stats.reviewed ?? 0}</h3>
            <div class="d-flex justify-content-between">
                <span class="text-success small"><i class="bi bi-check2-circle me-2"></i>For Approval</span>
            </div>
        </div>
    </div>
</j.RowCol>

<!-- table -->
<j.Card>
    {#if loadingData}
        <div class="d-flex justify-content-center p-4">
            <div class="spinner-border text-primary" role="status"></div>
        </div>
    {:else}
        <Table data={drafts} enableTotalCount enablePagination pageSize="10" bind:currentPage={tablePage}>
            <div slot="row" let:item class="row border-bottom custom-row small">
                <div class="col">
                    <div>
                        <span class="text-muted me-2">Subject:</span>
                        {#if $permissions.includes('DMS.DRAFTS_VIEW')}
                            <strong
                                class="custom-link"
                                onclick={() => {
                                    goto(page.url.pathname + `/view/${item.id}${p.toString()}`);
                                }}
                            >
                                {item.latest_version?.name}
                            </strong>
                        {:else}
                            <strong>
                                {item.latest_version?.name}
                            </strong>
                        {/if}
                    </div>
                    <div>
                        <span class="text-muted me-2">Doc. No.:</span>
                        <span>{item.document_no}</span>
                    </div>
                    <div>
                        <!-- allows edit for drafted, updated, and declined -->
                        {#if item.state.state_code == 'DOCSTATE1' || item.state.state_code == 'DOCSTATE3' || item.state.state_code == 'DOCSTATE7'}
                            <!-- check if user is permitted to edit -->
                            {#if $permissions.includes('DMS.DRAFTS_EDIT')}
                                <span
                                    class="text-info custom-link"
                                    onclick={() => {
                                        goto(page.url.pathname + `/edit/${item.id}${p.toString()}`);
                                    }}>Edit</span
                                >
                            {/if}
                        {/if}
                    </div>
                </div>
                <div class="col">
                    <div>
                        <span class="text-muted me-2">Status:</span>
                    </div>
                    <div class="d-flex flex-row flex-wrap gap-2">
                        <j.Tag name={docStatusMap[item.state.state_code].label} color={docStatusMap[item.state.state_code].color} />
                    </div>
                </div>
                <div class="col">
                    <div>
                        <span class="text-muted me-2">Tags:</span>
                    </div>
                    <div class="d-flex flex-row flex-wrap gap-2">
                        {#each item.tags as tag}
                            <j.Tag name={tag.name} color={tag.color} />
                        {/each}
                    </div>
                </div>
                <div class="col-auto ms-auto">
                    <div>
                        <span class="text-muted me-2">Date created:</span>
                        <span>{App.Format.date(item.created_at).toFullMonthDate()}</span>
                    </div>
                    <div>
                        <span class="text-muted me-2">By:</span>
                        <span>{item.creator.user.full_name_2}</span>
                    </div>
                </div>
            </div>
        </Table>
    {/if}
</j.Card>

<style>
    .stat-card {
        min-width: 250px;
    }
</style>
