import AppLayout from '@/layouts/app-layout';
import { Permission, type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { create, index } from '@/routes/permissions';
import { destroy, edit } from '@/actions/App/Http/Controllers/PermissionController';
import { useCan } from '@/hooks/use-can';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Permissions',
        href: index().url,
    },
];

export default function PermissionIndex({ permissions }: { permissions: Permission[] }) {
    const can = useCan();
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Permissions" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="flex justify-end">
                    {can('create_permissions') && (
                        <Link href={create().url}>
                            Create Permission
                        </Link>
                    )}
                </div>
                <Table>
                    <TableCaption>A list of Permissions.</TableCaption>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-[100px]">Name</TableHead>
                            <TableHead>Guard Name</TableHead>
                            <TableHead className="text-right">Action</TableHead>
                            {/* <TableHead className="text-right">Created At</TableHead> */}
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {permissions.map((permission) => (
                            <TableRow key={permission.id}>
                                <TableCell className="font-medium">{permission.name}</TableCell>
                                <TableCell>{permission.guard_name}</TableCell>
                                <TableCell>
                                    {permission.roles?.map((role) => (
                                        <span
                                            key={permission.id}
                                            className="badge badge-outline"
                                        >
                                            {role.name}
                                        </span>
                                    ))}
                                </TableCell>
                                <TableCell className="text-right">
                                    {can('update_permissions') && (
                                        <Link href={edit(permission)}
                                            className="mr-2"
                                        >
                                            Edit
                                        </Link>
                                    )}
                                    {can('delete_permissions') && (
                                        <Link href={destroy(permission)}
                                        className="mr-2"
                                    >
                                        Delete
                                    </Link>
                                    )}
                                </TableCell>
                                {/* <TableCell className="text-right">{permission.created_at}</TableCell> */}
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </AppLayout>
    );
}
