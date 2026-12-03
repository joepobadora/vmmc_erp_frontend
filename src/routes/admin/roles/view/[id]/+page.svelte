<script>
    import { goto } from '$app/navigation';
    import { page } from '$app/state';
    import j from '$lib/components/helper';
    import App from '$lib/assets/js/bootstrap';

    let { data } = $props();

    let code = $state(data.code ?? '');
    let name = $state(data.name ?? '');
    let description = $state(data.description ?? '');
    let status = $state(data.status ?? false);
    let permissions = $state(data.permissions ?? []);

    let checked = 'text-success bi-check-circle-fill';
    let unchecked = 'text-secondary bi-check-circle';

    const p = new App.ParamBuilder(page.url.searchParams);
</script>

<!-- controls -->
<j.RowCol>
    <!-- breadcrumbs -->
    <nav style="--bs-breadcrumb-divider: '>';">
        <ol class="breadcrumb">
            <li class="breadcrumb-item small"><a href="/admin">Admin Console</a></li>
            <li class="breadcrumb-item small"><a href="/admin/roles{p.toString()}">Roles</a></li>
            <li class="breadcrumb-item small active">View</li>
        </ol>
    </nav>
</j.RowCol>
<j.Card>
    <j.RowCol>
        <h5>View a role</h5>
        <p class="small text-muted">
            A role defines the specific permissions granted to a user, determining which actions they can perform within the system. Roles help enforce security and ensure users can only access
            functions relevant to their responsibilities.
        </p>
    </j.RowCol>
    <hr class="text-muted" />
    <h5>Role</h5>
    <j.Row>
        <j.Col span="6">
            <label for="code" class="form-label small">Code</label>
            <input bind:value={code} type="text" class="form-control form-control-sm" id="code" disabled />
        </j.Col>
    </j.Row>
    <j.Row>
        <j.Col span="6">
            <label for="name" class="form-label small">Name</label>
            <input bind:value={name} type="text" class="form-control form-control-sm" id="name" disabled />
        </j.Col>
    </j.Row>
    <j.RowCol>
        <label for="name" class="form-label small">Description</label>
        <input bind:value={description} type="text" class="form-control form-control-sm" id="name" disabled />
    </j.RowCol>
    <j.RowCol>
        <label for="status" class="form-label small">Status</label>
        <div>
            <span class="badge bg-{status == true ? 'success' : 'danger'}">{status == true ? 'Active' : 'Inactive'}</span>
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
                        <div class="small"><i class="bi {permissions.includes('DMS.DOCS_VIEW') == true ? checked : unchecked} me-2"></i>View</div>
                        <div class="small"><i class="bi {permissions.includes('DMS.DOCS_DOWNLOAD') == true ? checked : unchecked} me-2"></i>Download</div>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('DMS.DOCS_EDIT') == true ? checked : unchecked} me-2"></i>Edit</div>
                        <div class="small"><i class="bi {permissions.includes('DMS.DOCS_ROUTE') == true ? checked : unchecked} me-2"></i>Route</div>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('DMS.DOCS_ARCHIVE') == true ? checked : unchecked} me-2"></i>Archive</div>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('DMS.DOCS_SIGN') == true ? checked : unchecked} me-2"></i>Sign</div>
                    </td>
                </tr>
                <tr>
                    <td>
                        <p class="small" for="dmsDocuments"><i class="bi bi-folder me-2"></i>Reference Copies</p>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('DMS.REFCOPIES_VIEW') == true ? checked : unchecked} me-2"></i>View</div>
                        <div class="small"><i class="bi {permissions.includes('DMS.REFCOPIES_DOWNLOAD') == true ? checked : unchecked} me-2"></i>Download</div>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('DMS.REFCOPIES_EDIT') == true ? checked : unchecked} me-2"></i>Edit</div>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('DMS.REFCOPIES_DELETE') == true ? checked : unchecked} me-2"></i>Delete</div>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('DMS.REFCOPIES_ARCHIVE') == true ? checked : unchecked} me-2"></i>Archive</div>
                    </td>
                </tr>
                <tr>
                    <td>
                        <p class="small" for="dmsDocuments"><i class="bi bi-pencil-square me-2"></i>Drafts</p>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('DMS.DRAFTS_CREATE') == true ? checked : unchecked} me-2"></i>Create</div>
                        <div class="small"><i class="bi {permissions.includes('DMS.DRAFTS_POST') == true ? checked : unchecked} me-2"></i>Post</div>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('DMS.DRAFTS_VIEW') == true ? checked : unchecked} me-2"></i>View</div>
                        <div class="small"><i class="bi {permissions.includes('DMS.DRAFTS_REVIEW') == true ? checked : unchecked} me-2"></i>Review</div>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('DMS.DRAFTS_EDIT') == true ? checked : unchecked} me-2"></i>Edit</div>
                        <div class="small"><i class="bi {permissions.includes('DMS.DRAFTS_APPROVE') == true ? checked : unchecked} me-2"></i>Approve</div>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('DMS.DRAFTS_DELETE') == true ? checked : unchecked} me-2"></i>Delete</div>
                    </td>
                </tr>
                <tr>
                    <td>
                        <p class="small" for="dmsDocuments"><i class="bi bi-archive me-2"></i>Archive</p>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('DMS.ARCHIVE_VIEW') == true ? checked : unchecked} me-2"></i>View</div>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('DMS.ARCHIVE_EDIT') == true ? checked : unchecked} me-2"></i>Edit</div>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('DMS.ARCHIVE_DELETE') == true ? checked : unchecked} me-2"></i>Delete</div>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('DMS.ARCHIVE_UNARCHIVE') == true ? checked : unchecked} me-2"></i>Unarchive</div>
                    </td>
                </tr>
                <tr>
                    <td>
                        <p class="small" for="dmsDocuments"><i class="bi bi-trash me-2"></i>Trash</p>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('DMS.TRASH_VIEW') == true ? checked : unchecked} me-2"></i>View</div>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('DMS.TRASH_EDIT') == true ? checked : unchecked} me-2"></i>Edit</div>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('DMS.TRASH_RESTORE') == true ? checked : unchecked} me-2"></i>Restore</div>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('DMS.TRASH_PERMADELETE') == true ? checked : unchecked} me-2"></i>Permanently Delete</div>
                    </td>
                </tr>
                <tr>
                    <td>
                        <p class="small" for="dmsDocuments"><i class="bi bi-box-arrow-in-down me-2"></i>Incoming <span class="fst-italic">(Tracker)</span></p>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('DTS.INCOMING_VIEW') == true ? checked : unchecked} me-2"></i>View</div>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('DTS.INCOMING_RECEIVE') == true ? checked : unchecked} me-2"></i>Receive</div>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('DTS.INCOMING_REJECT') == true ? checked : unchecked} me-2"></i>Reject</div>
                    </td>
                    <td></td>
                </tr>
                <tr>
                    <td>
                        <p class="small" for="dmsDocuments"><i class="bi bi-inbox me-2"></i>Inbox <span class="fst-italic">(Tracker)</span></p>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('DTS.INBOX_VIEW') == true ? checked : unchecked} me-2"></i>View</div>
                        <div class="small"><i class="bi {permissions.includes('DTS.INBOX_TERMINATE') == true ? checked : unchecked} me-2"></i>Terminate</div>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('DTS.INBOX_RECEIVE') == true ? checked : unchecked} me-2"></i>Receive</div>
                        <div class="small"><i class="bi {permissions.includes('DTS.INBOX_RETRIEVE') == true ? checked : unchecked} me-2"></i>Retrieve</div>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('DTS.INBOX_RELEASE') == true ? checked : unchecked} me-2"></i>Release</div>
                        <div class="small"><i class="bi {permissions.includes('DTS.INBOX_COPY') == true ? checked : unchecked} me-2"></i>Copy</div>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('DTS.INBOX_FORWARD') == true ? checked : unchecked} me-2"></i>Forward</div>
                        <div class="small"><i class="bi {permissions.includes('DTS.INBOX_ARCHIVE') == true ? checked : unchecked} me-2"></i>Archive</div>
                    </td>
                </tr>
                <tr>
                    <td>
                        <p class="small" for="dmsDocuments"><i class="bi bi-send me-2"></i>Outgoing <span class="fst-italic">(Tracker)</span></p>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('DTS.OUTGOING_CREATE') == true ? checked : unchecked} me-2"></i>Create</div>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('DTS.OUTGOING_VIEW') == true ? checked : unchecked} me-2"></i>View</div>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('DTS.OUTGOING_RECALL') == true ? checked : unchecked} me-2"></i>Recall</div>
                    </td>
                    <td></td>
                </tr>
                <tr>
                    <td>
                        <p class="small" for="dmsDocuments"><i class="bi bi-megaphone me-2"></i>Broadcast Inbox <span class="fst-italic">(Tracker)</span></p>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('DTS.BROADCAST_VIEW') == true ? checked : unchecked} me-2"></i>View</div>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('DTS.BROADCAST_RETRIEVE') == true ? checked : unchecked} me-2"></i>Retrieve</div>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('DTS.BROADCAST_ARCHIVE') == true ? checked : unchecked} me-2"></i>Archive</div>
                    </td>
                    <td></td>
                </tr>
                <tr>
                    <td>
                        <p class="small" for="dmsDocuments"><i class="bi bi-archive me-2"></i>Archive <span class="fst-italic">(Tracker)</span></p>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('DTS.ARCHIVE_VIEW') == true ? checked : unchecked} me-2"></i>View</div>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('DTS.ARCHIVE_UNARCHIVE') == true ? checked : unchecked} me-2"></i>Unarchive</div>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('DTS.ARCHIVE_DELETE') == true ? checked : unchecked} me-2"></i>Delete</div>
                    </td>
                    <td></td>
                </tr>
                <tr>
                    <td>
                        <p class="small" for="dmsDocuments"><i class="bi bi-trash me-2"></i>Trash <span class="fst-italic">(Tracker)</span></p>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('DTS.TRASH_VIEW') == true ? checked : unchecked} me-2"></i>View</div>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('DTS.TRASH_RESTORE') == true ? checked : unchecked} me-2"></i>Restore</div>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('DTS.TRASH_PERMADELETE') == true ? checked : unchecked} me-2"></i>Permanently Delete</div>
                    </td>
                    <td></td>
                </tr>
                <!-- <tr>
                    <td>
                        <p class="small" for="dmsDocuments"><i class="bi bi-gear me-2"></i>Defaults <span class="fst-italic">(Settings)</span></p>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('SET.DEFAULTS_EDIT') == true ? checked : unchecked} me-2"></i>Edit</div>
                    </td>
                    <td> </td>
                    <td> </td>
                    <td> </td>
                </tr> -->
                <tr>
                    <td>
                        <p class="small" for="dmsDocuments"><i class="bi bi-tags me-2"></i>Document Tags <span class="fst-italic">(Settings)</span></p>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('SET.DOCTAGS_VIEW') == true ? checked : unchecked} me-2"></i>View</div>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('SET.DOCTAGS_CREATE') == true ? checked : unchecked} me-2"></i>Create</div>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('SET.DOCTAGS_EDIT') == true ? checked : unchecked} me-2"></i>Edit</div>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('SET.DOCTAGS_DELETE') == true ? checked : unchecked} me-2"></i>Delete</div>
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
                        <div class="small"><i class="bi {permissions.includes('ADMIN.ACC_VIEW') == true ? checked : unchecked} me-2"></i>View</div>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('ADMIN.ACC_CREATE') == true ? checked : unchecked} me-2"></i>Create</div>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('ADMIN.ACC_EDIT') == true ? checked : unchecked} me-2"></i>Edit</div>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('ADMIN.ACC_DELETE') == true ? checked : unchecked} me-2"></i>Delete</div>
                    </td>
                </tr>
                <tr>
                    <td>
                        <p class="small" for="dmsDocuments"><i class="bi bi-shield-lock me-2"></i>Roles</p>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('ADMIN.ROLES_VIEW') == true ? checked : unchecked} me-2"></i>View</div>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('ADMIN.ROLES_CREATE') == true ? checked : unchecked} me-2"></i>Create</div>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('ADMIN.ROLES_EDIT') == true ? checked : unchecked} me-2"></i>Edit</div>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('ADMIN.ROLES_DELETE') == true ? checked : unchecked} me-2"></i>Delete</div>
                    </td>
                </tr>
                <tr>
                    <td>
                        <p class="small" for="dmsDocuments"><i class="bi bi-geo-alt me-2"></i>Offices</p>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('ADMIN.OFFICES_VIEW') == true ? checked : unchecked} me-2"></i>View</div>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('ADMIN.OFFICES_CREATE') == true ? checked : unchecked} me-2"></i>Create</div>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('ADMIN.OFFICES_EDIT') == true ? checked : unchecked} me-2"></i>Edit</div>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('ADMIN.OFFICES_DELETE') == true ? checked : unchecked} me-2"></i>Delete</div>
                    </td>
                </tr>
                <tr>
                    <td>
                        <p class="small" for="dmsDocuments"><i class="bi bi-file-earmark-code me-2"></i>Document Types</p>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('ADMIN.DOCTYPES_VIEW') == true ? checked : unchecked} me-2"></i>View</div>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('ADMIN.DOCTYPES_CREATE') == true ? checked : unchecked} me-2"></i>Create</div>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('ADMIN.DOCTYPES_EDIT') == true ? checked : unchecked} me-2"></i>Edit</div>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('ADMIN.DOCTYPES_DELETE') == true ? checked : unchecked} me-2"></i>Delete</div>
                    </td>
                </tr>
                <tr>
                    <td>
                        <p class="small" for="dmsDocuments"><i class="bi bi-tags me-2"></i>Document Tags</p>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('ADMIN.DOCTAGS_VIEW') == true ? checked : unchecked} me-2"></i>View</div>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('ADMIN.DOCTAGS_CREATE') == true ? checked : unchecked} me-2"></i>Create</div>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('ADMIN.DOCTAGS_EDIT') == true ? checked : unchecked} me-2"></i>Edit</div>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('ADMIN.DOCTAGS_DELETE') == true ? checked : unchecked} me-2"></i>Delete</div>
                    </td>
                </tr>
                <tr>
                    <td>
                        <p class="small" for="dmsDocuments"><i class="bi bi-clock-history me-2"></i>Audit Trail</p>
                    </td>
                    <td>
                        <div class="small"><i class="bi {permissions.includes('ADMIN.AUDIT_VIEW') == true ? checked : unchecked} me-2"></i>View</div>
                    </td>
                    <td></td>
                    <td></td>
                    <td></td>
                </tr>
            </tbody>
        </table>
    </j.RowCol>
    <j.RowCol endx>
        <button
            type="button"
            class="btn btn-primary btn-sm px-3"
            onclick={() => {
                goto(`/admin/roles${p.toString()}`);
            }}>Okay</button
        >
    </j.RowCol>
</j.Card>
