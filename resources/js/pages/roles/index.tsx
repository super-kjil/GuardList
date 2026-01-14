import AppLayout from '@/layouts/app-layout';
import { Permission, Role, type BreadcrumbItem } from '@/types';
import { Head, Link, router } from '@inertiajs/react';
import { toast } from 'sonner';
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { index } from '@/routes/roles';
import { destroy } from '@/actions/App/Http/Controllers/RoleController';
import { Badge } from '@/components/ui/badge';
import { RoleFormDialog } from '@/components/role-form-dialog';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog"

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Roles',
        href: index().url,
    },
];

export default function RoleIndex({ roles, permissions }: { roles: Role[], permissions: Permission[] }) {
    const [createDialogOpen, setCreateDialogOpen] = useState(false);
    const [editingRole, setEditingRole] = useState<Role | null>(null);
    const [deletingRole, setDeletingRole] = useState<Role | null>(null);

    const confirmDelete = () => {
        if (!deletingRole) return;

        router.visit(destroy(deletingRole).url, {
            method: 'delete',
            onSuccess: () => {
                toast.success('Role deleted successfully!');
                setDeletingRole(null);
            },
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Roles" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="flex justify-end">
                    <Button onClick={() => setCreateDialogOpen(true)}>
                        Create Role
                    </Button>
                </div>
                <Table>
                    <TableCaption>A list of roles.</TableCaption>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-[100px]">Name</TableHead>
                            <TableHead>Guard Name</TableHead>
                            <TableHead>Permissions</TableHead>
                            <TableHead className="text-right">Action</TableHead>
                            <TableHead className="text-right">Created At</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {roles.map((role) => (
                            <TableRow key={role.id}>
                                <TableCell className="font-medium">{role.name}</TableCell>
                                <TableCell>{role.guard_name}</TableCell>
                                <TableCell>
                                    {role.permissions?.map((permission) => (
                                        <Badge
                                            key={permission.id}
                                            className="mr-2"
                                        >
                                            {permission.name}
                                        </Badge>
                                    ))}
                                </TableCell>
                                <TableCell className="text-right">
                                    <Button
                                        variant="link"
                                        onClick={() => setEditingRole(role)}
                                        className="mr-2"
                                    >
                                        Edit
                                    </Button>
                                    <Button
                                        variant="link"
                                        onClick={() => setDeletingRole(role)}
                                        className="mr-2"
                                    >
                                        Delete
                                    </Button>
                                </TableCell>
                                <TableCell className="text-right">{role.created_at}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>

            <RoleFormDialog
                mode="create"
                permissions={permissions}
                open={createDialogOpen}
                onOpenChange={setCreateDialogOpen}
            />

            <RoleFormDialog
                mode="edit"
                role={editingRole || undefined}
                permissions={permissions}
                open={editingRole !== null}
                onOpenChange={(open) => !open && setEditingRole(null)}
            />

            <AlertDialog open={deletingRole !== null} onOpenChange={(open) => !open && setDeletingRole(null)}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This action cannot be undone. This will permanently delete the role
                            <span className="font-semibold text-foreground"> "{deletingRole?.name}"</span> and remove it from our servers.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                            onClick={confirmDelete}
                            // className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                        >
                            Delete
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </AppLayout>
    );
}
