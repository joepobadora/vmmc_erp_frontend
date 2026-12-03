<script>
    import { goto } from '$app/navigation';
    import App from '$lib/assets/js/bootstrap';
    import { Alert } from '$lib/stores/alert';
    import z from 'zod';
    import { page } from '$app/state';
    import j from '$lib/components/helper';
    import Auth from '$lib/components/Auth.svelte';

    let auth = $state();

    let permissions = $state({
        'ADMIN.ACC_VIEW': false,
        'ADMIN.ACC_CREATE': false,
        'ADMIN.ACC_EDIT': false,
        'ADMIN.ACC_DELETE': false,
        'ADMIN.ROLES_VIEW': false,
        'ADMIN.ROLES_CREATE': false,
        'ADMIN.ROLES_EDIT': false,
        'ADMIN.ROLES_DELETE': false,
        'ADMIN.OFFICES_VIEW': false,
        'ADMIN.OFFICES_CREATE': false,
        'ADMIN.OFFICES_EDIT': false,
        'ADMIN.OFFICES_DELETE': false,
        'ADMIN.DOCTYPES_VIEW': false,
        'ADMIN.DOCTYPES_CREATE': false,
        'ADMIN.DOCTYPES_EDIT': false,
        'ADMIN.DOCTYPES_DELETE': false,
        'ADMIN.DOCTAGS_VIEW': false,
        'ADMIN.DOCTAGS_CREATE': false,
        'ADMIN.DOCTAGS_EDIT': false,
        'ADMIN.DOCTAGS_DELETE': false,
        'ADMIN.AUDIT_VIEW': false,

        'DMS.DOCS_VIEW': false,
        'DMS.DOCS_EDIT': false,
        'DMS.DOCS_ARCHIVE': false,
        'DMS.DOCS_SIGN': false,
        'DMS.DOCS_DOWNLOAD': false,
        'DMS.DOCS_ROUTE': false,
        'DMS.REFCOPIES_VIEW': false,
        'DMS.REFCOPIES_EDIT': false,
        'DMS.REFCOPIES_DELETE': false,
        'DMS.REFCOPIES_ARCHIVE': false,
        'DMS.REFCOPIES_DOWNLOAD': false,
        'DMS.DRAFTS_CREATE': false,
        'DMS.DRAFTS_VIEW': false,
        'DMS.DRAFTS_EDIT': false,
        'DMS.DRAFTS_DELETE': false,
        'DMS.DRAFTS_POST': false,
        'DMS.DRAFTS_REVIEW': false,
        'DMS.DRAFTS_APPROVE': false,
        'DMS.ARCHIVE_VIEW': false,
        'DMS.ARCHIVE_EDIT': false,
        'DMS.ARCHIVE_DELETE': false,
        'DMS.ARCHIVE_UNARCHIVE': false,
        'DMS.TRASH_VIEW': false,
        'DMS.TRASH_EDIT': false,
        'DMS.TRASH_RESTORE': false,
        'DMS.TRASH_PERMADELETE': false,

        'DTS.INCOMING_VIEW': false,
        'DTS.INCOMING_RECEIVE': false,
        'DTS.INCOMING_REJECT': false,
        'DTS.INBOX_VIEW': false,
        'DTS.INBOX_RECEIVE': false,
        'DTS.INBOX_RELEASE': false,
        'DTS.INBOX_FORWARD': false,
        'DTS.INBOX_TERMINATE': false,
        'DTS.INBOX_RETRIEVE': false,
        'DTS.INBOX_COPY': false,
        'DTS.INBOX_ARCHIVE': false,
        'DTS.OUTGOING_CREATE': false,
        'DTS.OUTGOING_VIEW': false,
        'DTS.OUTGOING_RECALL': false,
        'DTS.BROADCAST_VIEW': false,
        'DTS.BROADCAST_RETRIEVE': false,
        'DTS.BROADCAST_ARCHIVE': false,
        'DTS.ARCHIVE_VIEW': false,
        'DTS.ARCHIVE_UNARCHIVE': false,
        'DTS.ARCHIVE_DELETE': false,
        'DTS.TRASH_VIEW': false,
        'DTS.TRASH_RESTORE': false,
        'DTS.TRASH_PERMADELETE': false,

        'SET.DEFAULTS_EDIT': false,

        'SET.DOCTAGS_VIEW': false,
        'SET.DOCTAGS_CREATE': false,
        'SET.DOCTAGS_EDIT': false,
        'SET.DOCTAGS_DELETE': false,
    });

    let code = $state('');
    let name = $state('');
    let description = $state('');
    let status = $state(true);

    let saving = $state(false);

    let errors = $state({});

    const p = new App.ParamBuilder(page.url.searchParams);

    const schema = z.object({
        code: z.string().nonempty('Required.'),
        name: z.string().nonempty('Required.'),
    });

    async function save() {
        const validate = schema.safeParse({
            code,
            name,
        });

        if (!validate.success) {
            errors = validate.error.flatten().fieldErrors;
            return;
        } else {
            errors = {};
        }

        // update personal information
        try {
            // password auth
            if (!(await auth.confirm())) return;

            // udpate button state
            saving = true;

            const result = await App.API.post('/admin/roles/store', {
                code: code,
                name: name,
                description: description,
                status: status,
                permissions: permissions,
            });

            if (result.data.success) {
                setTimeout(() => {
                    goto(`/admin/roles${p.toString()}`);
                    Alert.show('success', 'Update success.', result.data.success_code);
                }, 600);
            } else {
                setTimeout(() => {
                    Alert.show('error', 'Update failed.', result.data.error_code);
                }, 600);
            }
        } catch (err) {
            Alert.show('error', 'Bad request.', err.message);
        } finally {
            saving = false;
        }
    }
</script>

<Auth bind:me={auth} warning="You are about to create a role." />

<!-- controls -->
<j.RowCol>
    <!-- breadcrumbs -->
    <nav style="--bs-breadcrumb-divider: '>';">
        <ol class="breadcrumb">
            <li class="breadcrumb-item small"><a href="/admin">Admin Console</a></li>
            <li class="breadcrumb-item small"><a href="/admin/roles{p.toString()}">Roles</a></li>
            <li class="breadcrumb-item small active">Add</li>
        </ol>
    </nav>
</j.RowCol>

<j.Card>
    <j.RowCol>
        <h5>Add a new role</h5>
        <p class="small text-muted">
            A role defines the specific permissions granted to a user, determining which actions they can perform within the system. Roles help enforce security and ensure users can only access
            functions relevant to their responsibilities.
        </p>
    </j.RowCol>
    <hr class="text-muted" />
    <h5>Role</h5>
    <j.Row>
        <j.Col span="6">
            <label for="name" class="form-label small">Code<span class="ms-1 text-danger">*</span></label>
            <input
                bind:value={code}
                oninput={(e) => (code = e.target.value.toUpperCase())}
                type="text"
                class="form-control form-control-sm {errors.code ? 'is-invalid' : ''}"
                id="name"
                placeholder="OFFICE_POSITION"
            />
            <p class="text-danger small mb-auto {errors.code ? '' : 'd-none'}">{errors.code?.[0]}</p>
        </j.Col>
    </j.Row>
    <j.Row>
        <j.Col span="6">
            <label for="name" class="form-label small">Name<span class="ms-1 text-danger">*</span></label>
            <input bind:value={name} type="text" class="form-control form-control-sm {errors.name ? 'is-invalid' : ''}" id="name" placeholder="Name" />
            <p class="text-danger small mb-auto {errors.name ? '' : 'd-none'}">{errors.name?.[0]}</p>
        </j.Col>
    </j.Row>
    <j.RowCol>
        <label for="name" class="form-label small">Description</label>
        <input bind:value={description} type="text" class="form-control form-control-sm" id="name" placeholder="Description" />
    </j.RowCol>
    <j.RowCol>
        <label for="status" class="form-label small">Status</label>
        <div class="form-check form-switch">
            <input bind:checked={status} class="form-check-input" type="checkbox" id="status" />
            <label class="form-check-label small" for="status">Active</label>
        </div>
    </j.RowCol>
    <hr class="text-muted" />
    <h5>Permissions</h5>
    <j.RowCol>
        <label for="dex" class="form-label small">DEx</label>
        <table class="table" id="dex">
            <tbody>
                <tr>
                    <td>
                        <p class="small" for="dmsDocuments"><i class="bi bi-folder me-2"></i>Documents</p>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['DMS.DOCS_VIEW']} class="form-check-input" type="checkbox" id="dmsDocumentsView" />
                            <label class="form-check-label small" for="dmsDocumentsView">View</label>
                        </div>
                        <div class="form-check">
                            <input bind:checked={permissions['DMS.DOCS_DOWNLOAD']} class="form-check-input" type="checkbox" id="dmsDocumentsDownload" />
                            <label class="form-check-label small" for="dmsDocumentsDownload">Download</label>
                        </div>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['DMS.DOCS_EDIT']} class="form-check-input" type="checkbox" id="dmsDocumentsEdit" />
                            <label class="form-check-label small" for="dmsDocumentsEdit">Edit</label>
                        </div>
                        <div class="form-check">
                            <input bind:checked={permissions['DMS.DOCS_ROUTE']} class="form-check-input" type="checkbox" id="dmsDocumentsRoute" />
                            <label class="form-check-label small" for="dmsDocumentsRoute">Route</label>
                        </div>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['DMS.DOCS_ARCHIVE']} class="form-check-input" type="checkbox" id="dmsDocumentsArchive" />
                            <label class="form-check-label small" for="dmsDocumentsArchive">Archive</label>
                        </div>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['DMS.DOCS_SIGN']} class="form-check-input" type="checkbox" id="dmsDocumentsSign" />
                            <label class="form-check-label small" for="dmsDocumentsSign">Sign</label>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td>
                        <p class="small" for="dmsDocuments"><i class="bi bi-folder me-2"></i>Reference Copies</p>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['DMS.REFCOPIES_VIEW']} class="form-check-input" type="checkbox" id="dmsRefView" />
                            <label class="form-check-label small" for="dmsRefView">View</label>
                        </div>
                        <div class="form-check">
                            <input bind:checked={permissions['DMS.REFCOPIES_DOWNLOAD']} class="form-check-input" type="checkbox" id="dmsRefDownload" />
                            <label class="form-check-label small" for="dmsRefDownload">Download</label>
                        </div>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['DMS.REFCOPIES_EDIT']} class="form-check-input" type="checkbox" id="dmsRefEdit" />
                            <label class="form-check-label small" for="dmsRefEdit">Edit</label>
                        </div>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['DMS.REFCOPIES_DELETE']} class="form-check-input" type="checkbox" id="dmsRefDelete" />
                            <label class="form-check-label small" for="dmsRefDelete">Delete</label>
                        </div>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['DMS.REFCOPIES_ARCHIVE']} class="form-check-input" type="checkbox" id="dmsRefArchive" />
                            <label class="form-check-label small" for="dmsRefArchive">Archive</label>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td>
                        <p class="small" for="dmsDocuments"><i class="bi bi-pencil-square me-2"></i>Drafts</p>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['DMS.DRAFTS_CREATE']} class="form-check-input" type="checkbox" id="dmsDraftsCreate" />
                            <label class="form-check-label small" for="dmsDraftsCreate">Create</label>
                        </div>
                        <div class="form-check">
                            <input bind:checked={permissions['DMS.DRAFTS_POST']} class="form-check-input" type="checkbox" id="dmsDraftsPost" />
                            <label class="form-check-label small" for="dmsDraftsPost">Post</label>
                        </div>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['DMS.DRAFTS_VIEW']} class="form-check-input" type="checkbox" id="dmsDraftsView" />
                            <label class="form-check-label small" for="dmsDraftsView">View</label>
                        </div>
                        <div class="form-check">
                            <input bind:checked={permissions['DMS.DRAFTS_REVIEW']} class="form-check-input" type="checkbox" id="dmsDraftsReview" />
                            <label class="form-check-label small" for="dmsDraftsReview">Review</label>
                        </div>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['DMS.DRAFTS_EDIT']} class="form-check-input" type="checkbox" id="dmsDraftsEdit" />
                            <label class="form-check-label small" for="dmsDraftsEdit">Edit</label>
                        </div>
                        <div class="form-check">
                            <input bind:checked={permissions['DMS.DRAFTS_APPROVE']} class="form-check-input" type="checkbox" id="dmsDraftsApprove" />
                            <label class="form-check-label small" for="dmsDraftsApprove">Approve</label>
                        </div>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['DMS.DRAFTS_DELETE']} class="form-check-input" type="checkbox" id="dmsDraftsDelete" />
                            <label class="form-check-label small" for="dmsDraftsDelete">Delete</label>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td>
                        <p class="small" for="dmsDocuments"><i class="bi bi-archive me-2"></i>Archive</p>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['DMS.ARCHIVE_VIEW']} class="form-check-input" type="checkbox" id="dmsArchiveView" />
                            <label class="form-check-label small" for="dmsArchiveView">View</label>
                        </div>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['DMS.ARCHIVE_EDIT']} class="form-check-input" type="checkbox" id="dmsArchiveEdit" />
                            <label class="form-check-label small" for="dmsArchiveEdit">Edit</label>
                        </div>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['DMS.ARCHIVE_DELETE']} class="form-check-input" type="checkbox" id="dmsArchiveDelete" />
                            <label class="form-check-label small" for="dmsArchiveDelete">Delete</label>
                        </div>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['DMS.ARCHIVE_UNARCHIVE']} class="form-check-input" type="checkbox" id="dmsArchiveUnarchive" />
                            <label class="form-check-label small" for="dmsArchiveUnarchive">Unarchive</label>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td>
                        <p class="small" for="dmsDocuments"><i class="bi bi-trash me-2"></i>Trash</p>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['DMS.TRASH_VIEW']} class="form-check-input" type="checkbox" id="dmsTrashView" />
                            <label class="form-check-label small" for="dmsTrashView">View</label>
                        </div>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['DMS.TRASH_EDIT']} class="form-check-input" type="checkbox" id="dmsTrashEdit" />
                            <label class="form-check-label small" for="dmsTrashEdit">Edit</label>
                        </div>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['DMS.TRASH_RESTORE']} class="form-check-input" type="checkbox" id="dmsTrashRestore" />
                            <label class="form-check-label small" for="dmsTrashRestore">Restore</label>
                        </div>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['DMS.TRASH_PERMADELETE']} class="form-check-input" type="checkbox" id="dmsTrashPermaDelete" />
                            <label class="form-check-label small" for="dmsTrashPermaDelete">Permanently Delete</label>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td>
                        <p class="small" for="dmsDocuments"><i class="bi bi-box-arrow-in-down me-2"></i>Incoming <span class="fst-italic">(Tracker)</span></p>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['DTS.INCOMING_VIEW']} class="form-check-input" type="checkbox" id="dtsIncomingView" />
                            <label class="form-check-label small" for="dtsIncomingView">View</label>
                        </div>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['DTS.INCOMING_RECEIVE']} class="form-check-input" type="checkbox" id="dtsIncomingReceive" />
                            <label class="form-check-label small" for="dtsIncomingReceive">Receive</label>
                        </div>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['DTS.INCOMING_REJECT']} class="form-check-input" type="checkbox" id="dtsIncomingReject" />
                            <label class="form-check-label small" for="dtsIncomingReject">Reject</label>
                        </div>
                    </td>
                    <td></td>
                </tr>
                <tr>
                    <td>
                        <p class="small" for="dmsDocuments"><i class="bi bi-inbox me-2"></i>Inbox <span class="fst-italic">(Tracker)</span></p>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['DTS.INBOX_VIEW']} class="form-check-input" type="checkbox" id="dtsInboxView" />
                            <label class="form-check-label small" for="dtsInboxView">View</label>
                        </div>
                        <div class="form-check">
                            <input bind:checked={permissions['DTS.INBOX_TERMINATE']} class="form-check-input" type="checkbox" id="dtsInboxTerminate" />
                            <label class="form-check-label small" for="dtsInboxTerminate">Terminate</label>
                        </div>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['DTS.INBOX_RECEIVE']} class="form-check-input" type="checkbox" id="dtsInboxReceive" />
                            <label class="form-check-label small" for="dtsInboxReceive">Receive</label>
                        </div>
                        <div class="form-check">
                            <input bind:checked={permissions['DTS.INBOX_RETRIEVE']} class="form-check-input" type="checkbox" id="dtsInboxRetrieve" />
                            <label class="form-check-label small" for="dtsInboxRetrieve">Retrieve</label>
                        </div>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['DTS.INBOX_RELEASE']} class="form-check-input" type="checkbox" id="dtsInboxRelease" />
                            <label class="form-check-label small" for="dtsInboxRelease">Release</label>
                        </div>
                        <div class="form-check">
                            <input bind:checked={permissions['DTS.INBOX_COPY']} class="form-check-input" type="checkbox" id="dtsInboxCopy" />
                            <label class="form-check-label small" for="dtsInboxCopy">Copy</label>
                        </div>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['DTS.INBOX_FORWARD']} class="form-check-input" type="checkbox" id="dtsInboxForward" />
                            <label class="form-check-label small" for="dtsInboxForward">Forward</label>
                        </div>
                        <div class="form-check">
                            <input bind:checked={permissions['DTS.INBOX_ARCHIVE']} class="form-check-input" type="checkbox" id="dtsInboxArchive" />
                            <label class="form-check-label small" for="dtsInboxArchive">Archive</label>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td>
                        <p class="small" for="dmsDocuments"><i class="bi bi-send me-2"></i>Outgoing <span class="fst-italic">(Tracker)</span></p>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['DTS.OUTGOING_CREATE']} class="form-check-input" type="checkbox" id="dtsOutgoingCreate" />
                            <label class="form-check-label small" for="dtsOutgoingCreate">Create</label>
                        </div>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['DTS.OUTGOING_VIEW']} class="form-check-input" type="checkbox" id="dtsOutgoingView" />
                            <label class="form-check-label small" for="dtsOutgoingView">View</label>
                        </div>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['DTS.OUTGOING_RECALL']} class="form-check-input" type="checkbox" id="dtsOutgoingRecall" />
                            <label class="form-check-label small" for="dtsOutgoingRecall">Recall</label>
                        </div>
                    </td>
                    <td></td>
                </tr>
                <tr>
                    <td>
                        <p class="small" for="dmsDocuments"><i class="bi bi-megaphone me-2"></i>Broadcast Inbox <span class="fst-italic">(Tracker)</span></p>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['DTS.BROADCAST_VIEW']} class="form-check-input" type="checkbox" id="dtsBroadcastView" />
                            <label class="form-check-label small" for="dtsBroadcastView">View</label>
                        </div>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['DTS.BROADCAST_RETRIEVE']} class="form-check-input" type="checkbox" id="dtsBroadcastRetrieve" />
                            <label class="form-check-label small" for="dtsBroadcastRetrieve">Retrieve</label>
                        </div>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['DTS.BROADCAST_ARCHIVE']} class="form-check-input" type="checkbox" id="dtsBroadcastArchive" />
                            <label class="form-check-label small" for="dtsBroadcastArchive">Archive</label>
                        </div>
                    </td>
                    <td></td>
                </tr>
                <tr>
                    <td>
                        <p class="small" for="dmsDocuments"><i class="bi bi-archive me-2"></i>Archive <span class="fst-italic">(Tracker)</span></p>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['DTS.ARCHIVE_VIEW']} class="form-check-input" type="checkbox" id="dtsArchiveView" />
                            <label class="form-check-label small" for="dtsArchiveView">View</label>
                        </div>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['DTS.ARCHIVE_UNARCHIVE']} class="form-check-input" type="checkbox" id="dtsArchiveUnarchive" />
                            <label class="form-check-label small" for="dtsArchiveUnarchive">Unarchive</label>
                        </div>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['DTS.ARCHIVE_DELETE']} class="form-check-input" type="checkbox" id="dtsArchiveDelete" />
                            <label class="form-check-label small" for="dtsArchiveDelete">Delete</label>
                        </div>
                    </td>
                    <td></td>
                </tr>
                <tr>
                    <td>
                        <p class="small" for="dmsDocuments"><i class="bi bi-trash me-2"></i>Trash <span class="fst-italic">(Tracker)</span></p>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['DTS.TRASH_VIEW']} class="form-check-input" type="checkbox" id="dtsTrashView" />
                            <label class="form-check-label small" for="dtsTrashView">View</label>
                        </div>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['DTS.TRASH_RESTORE']} class="form-check-input" type="checkbox" id="dtsTrashRestore" />
                            <label class="form-check-label small" for="dtsTrashRestore">Restore</label>
                        </div>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['DTS.TRASH_PERMADELETE']} class="form-check-input" type="checkbox" id="dtsTrashPermaDelete" />
                            <label class="form-check-label small" for="dtsTrashPermaDelete">Permanently Delete</label>
                        </div>
                    </td>
                    <td></td>
                </tr>
                <!-- <tr>
                    <td>
                        <p class="small" for="dmsDocuments"><i class="bi bi-gear me-2"></i>Defaults <span class="fst-italic">(Settings)</span></p>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['SET.DEFAULTS_EDIT']} class="form-check-input" type="checkbox" id="setDefaultsEdit" />
                            <label class="form-check-label small" for="setDefaultsEdit">Edit</label>
                        </div>
                    </td>
                    <td></td>
                    <td></td>
                    <td></td>
                </tr> -->
                <tr>
                    <td>
                        <p class="small" for="dmsDocuments"><i class="bi bi-tags me-2"></i>Document Tags <span class="fst-italic">(Settings)</span></p>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['SET.DOCTAGS_VIEW']} class="form-check-input" type="checkbox" id="setDocTagsView" />
                            <label class="form-check-label small" for="setDocTagsView">View</label>
                        </div>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['SET.DOCTAGS_CREATE']} class="form-check-input" type="checkbox" id="setDocTagsCreate" />
                            <label class="form-check-label small" for="setDocTagsCreate">Create</label>
                        </div>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['SET.DOCTAGS_EDIT']} class="form-check-input" type="checkbox" id="setDocTagsEdit" />
                            <label class="form-check-label small" for="setDocTagsEdit">Edit</label>
                        </div>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['SET.DOCTAGS_DELETE']} class="form-check-input" type="checkbox" id="setDocTagsDelete" />
                            <label class="form-check-label small" for="setDocTagsDelete">Delete</label>
                        </div>
                    </td>
                </tr>
            </tbody>
        </table>
    </j.RowCol>
    <j.RowCol>
        <label for="admin" class="form-label small">Admin</label>
        <table class="table" id="admin">
            <tbody>
                <tr>
                    <td>
                        <p class="small" for="dmsDocuments"><i class="bi bi-people me-2"></i>Accounts</p>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['ADMIN.ACC_VIEW']} class="form-check-input" type="checkbox" id="adminAccountsView" />
                            <label class="form-check-label small" for="adminAccountsView">View</label>
                        </div>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['ADMIN.ACC_CREATE']} class="form-check-input" type="checkbox" id="adminAccountsCreate" />
                            <label class="form-check-label small" for="adminAccountsCreate">Create</label>
                        </div>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['ADMIN.ACC_EDIT']} class="form-check-input" type="checkbox" id="adminAccountsEdit" />
                            <label class="form-check-label small" for="adminAccountsEdit">Edit</label>
                        </div>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['ADMIN.ACC_DELETE']} class="form-check-input" type="checkbox" id="adminAccountsDelete" />
                            <label class="form-check-label small" for="adminAccountsDelete">Delete</label>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td>
                        <p class="small" for="dmsDocuments"><i class="bi bi-shield-lock me-2"></i>Roles</p>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['ADMIN.ROLES_VIEW']} class="form-check-input" type="checkbox" id="adminRolesView" />
                            <label class="form-check-label small" for="adminRolesView">View</label>
                        </div>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['ADMIN.ROLES_CREATE']} class="form-check-input" type="checkbox" id="adminRolesCreate" />
                            <label class="form-check-label small" for="adminRolesCreate">Create</label>
                        </div>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['ADMIN.ROLES_EDIT']} class="form-check-input" type="checkbox" id="adminRolesEdit" />
                            <label class="form-check-label small" for="adminRolesEdit">Edit</label>
                        </div>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['ADMIN.ROLES_DELETE']} class="form-check-input" type="checkbox" id="adminRolesDelete" />
                            <label class="form-check-label small" for="adminRolesDelete">Delete</label>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td>
                        <p class="small" for="dmsDocuments"><i class="bi bi-geo-alt me-2"></i>Offices</p>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['ADMIN.OFFICES_VIEW']} class="form-check-input" type="checkbox" id="adminOfficesView" />
                            <label class="form-check-label small" for="adminOfficesView">View</label>
                        </div>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['ADMIN.OFFICES_CREATE']} class="form-check-input" type="checkbox" id="adminOfficesCreate" />
                            <label class="form-check-label small" for="adminOfficesCreate">Create</label>
                        </div>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['ADMIN.OFFICES_EDIT']} class="form-check-input" type="checkbox" id="adminOfficesEdit" />
                            <label class="form-check-label small" for="adminOfficesEdit">Edit</label>
                        </div>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['ADMIN.OFFICES_DELETE']} class="form-check-input" type="checkbox" id="adminOfficesDelete" />
                            <label class="form-check-label small" for="adminOfficesDelete">Delete</label>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td>
                        <p class="small" for="dmsDocuments"><i class="bi bi-file-earmark-code me-2"></i>Document Types</p>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['ADMIN.DOCTYPES_VIEW']} class="form-check-input" type="checkbox" id="adminDocTypesView" />
                            <label class="form-check-label small" for="adminDocTypesView">View</label>
                        </div>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['ADMIN.DOCTYPES_CREATE']} class="form-check-input" type="checkbox" id="adminDocTypesCreate" />
                            <label class="form-check-label small" for="adminDocTypesCreate">Create</label>
                        </div>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['ADMIN.DOCTYPES_EDIT']} class="form-check-input" type="checkbox" id="adminDocTypesEdit" />
                            <label class="form-check-label small" for="adminDocTypesEdit">Edit</label>
                        </div>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['ADMIN.DOCTYPES_DELETE']} class="form-check-input" type="checkbox" id="adminDocTypesDelete" />
                            <label class="form-check-label small" for="adminDocTypesDelete">Delete</label>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td>
                        <p class="small" for="dmsDocuments"><i class="bi bi-tags me-2"></i>Document Tags</p>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['ADMIN.DOCTAGS_VIEW']} class="form-check-input" type="checkbox" id="adminDocTagsView" />
                            <label class="form-check-label small" for="adminDocTagsView">View</label>
                        </div>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['ADMIN.DOCTAGS_CREATE']} class="form-check-input" type="checkbox" id="adminDocTagsCreate" />
                            <label class="form-check-label small" for="adminDocTagsCreate">Create</label>
                        </div>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['ADMIN.DOCTAGS_EDIT']} class="form-check-input" type="checkbox" id="adminDocTagsEdit" />
                            <label class="form-check-label small" for="adminDocTagsEdit">Edit</label>
                        </div>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['ADMIN.DOCTAGS_DELETE']} class="form-check-input" type="checkbox" id="adminDocTagsDelete" />
                            <label class="form-check-label small" for="adminDocTagsDelete">Delete</label>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td>
                        <p class="small" for="dmsDocuments"><i class="bi bi-clock-history me-2"></i>Audit Trail</p>
                    </td>
                    <td>
                        <div class="form-check">
                            <input bind:checked={permissions['ADMIN.AUDIT_VIEW']} class="form-check-input" type="checkbox" id="adminAuditView" />
                            <label class="form-check-label small" for="adminAuditView">View</label>
                        </div>
                    </td>
                    <td></td>
                    <td></td>
                    <td></td>
                </tr>
            </tbody>
        </table>
    </j.RowCol>
    <j.RowCol endx>
        <div class="d-flex gap-2">
            <button
                type="button"
                class="btn btn-light border btn-sm px-3 {saving == true ? 'd-none' : ''}"
                onclick={() => {
                    goto(`/admin/roles${p.toString()}`);
                }}>Cancel</button
            >
            <j.Button label="Save" loadinglabel="Saving" icon="bi-check-lg" loading={saving} onClick={save} />
        </div>
    </j.RowCol>
</j.Card>
