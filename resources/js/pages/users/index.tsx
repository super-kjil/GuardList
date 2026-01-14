import AppLayout from '@/layouts/app-layout';
import { create, index } from '@/routes/users';
import { destroy, edit } from '@/actions/App/Http/Controllers/UserController';
import { User, type BreadcrumbItem } from '@/types';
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
import { Badge } from "@/components/ui/badge"

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Users',
        href: index().url,
    },
];

export default function UserIndex({ users }: { users: User[] }) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Users" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="flex justify-end">
                    <Link href={create().url}>
                        Create User
                    </Link>
                </div>
                <Table>
                    <TableCaption>A list of your recent invoices.</TableCaption>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-[100px]">Name</TableHead>
                            <TableHead>Email</TableHead>
                            <TableHead>Roles</TableHead>
                            <TableHead className="text-right">Action</TableHead>
                            <TableHead className="text-right">Created At</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {users.map((user) => (
                            <TableRow key={user.id}>
                                <TableCell className="font-medium">{user.name}</TableCell>
                                <TableCell>{user.email}</TableCell>
                                <TableCell>
                                    {user.roles?.map((role) => (
                                        <Badge
                                            key={role.id}
                                            className="mr-2"
                                            // variant="secondary"
                                        >
                                            {role.name}
                                        </Badge>
                                    ))}
                                </TableCell>
                                <TableCell className="text-right">
                                    <Link href={edit(user)}

                                        className="mr-2"
                                    >
                                        Edit
                                    </Link>
                                    <Link href={destroy(user)}
                                        className="mr-2"
                                    >
                                        Delete
                                    </Link>
                                </TableCell>
                                <TableCell className="text-right">{user.created_at}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </AppLayout>
    );
}
