<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\File;
use Inertia\Inertia;

class ListController extends Controller
{
    public function index()
    {
        return Inertia::render('List/list');
    }

    public function store(Request $request)
    {
        $request->validate([
            'text',
            'text2',
        ]);

        $text = $request->input('text');
        $text2 = $request->input('text2');

        if ($text) {
            $filePath = public_path('list/list.txt');
            if (!File::exists(dirname($filePath))) {
                File::makeDirectory(dirname($filePath), 0755, true);
            }
            File::append($filePath, $text . PHP_EOL);
        }

        if ($text2) {
            $filePath2 = public_path('list/list2.txt');
            if (!File::exists(dirname($filePath2))) {
                File::makeDirectory(dirname($filePath2), 0755, true);
            }
            File::append($filePath2, $text2 . PHP_EOL);
        }

        return back()->with('success', 'Text added to lists successfully!');
    }
}
