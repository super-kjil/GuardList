import AppLayout from '@/layouts/app-layout';
import { Task, type BreadcrumbItem } from '@/types';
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
import { create, index } from '@/routes/tasks';
import { destroy, edit } from '@/actions/App/Http/Controllers/TaskController';
import { useCan } from '@/hooks/use-can';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Tasks',
        href: index().url,
    },
];

export default function TaskIndex({ tasks }: { tasks: Task[] }) {
    const can = useCan();
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Tasks" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="flex justify-end">
                    {can('create_tasks') && (
                        <Link href={create().url}>
                            Create Task
                        </Link>
                    )}
                </div>
                <Table>
                    <TableCaption>A list of Tasks.</TableCaption>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-[100px]">Title</TableHead>
                            <TableHead>Description</TableHead>
                            <TableHead>Priority</TableHead>
                            <TableHead>Due Date</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Action</TableHead>
                            <TableHead className="text-right">Created At</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {tasks.map((task) => (
                            <TableRow key={task.id}>
                                <TableCell className="font-medium">{task.title}</TableCell>
                                <TableCell>{task.description}</TableCell>
                                <TableCell>{task.priority}</TableCell>
                                <TableCell>{task.due_date}</TableCell>
                                <TableCell>{task.is_completed ? 'Yes' : 'No'}</TableCell>
                                <TableCell className="text-right">
                                    {can('update_tasks') && (
                                        <Link href={edit(task)}
                                            className="mr-2"
                                        >
                                            Edit
                                        </Link>
                                    )}
                                    {can('delete_tasks') && (
                                        <Link href={destroy(task)}
                                            className="mr-2"
                                        >
                                            Delete
                                        </Link>
                                    )}
                                </TableCell>
                                <TableCell className="text-right">{task.created_at}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </AppLayout>
    );
}
