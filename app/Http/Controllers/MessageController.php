<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Services\MessageServices;

class MessageController extends Controller
{
    protected $messageService;

    public function __construct(MessageServices $messageService)
    {
        $this->messageService = $messageService;
    }

    // GET conversation between logged user and selected user
  public function getMessages($userId)
{
    try {
        $messages = $this->messageService->getMessages($userId);

        return response()->json([
            'messages' => $messages
        ]);
    } catch (\Exception $e) {
        return response()->json([
            'error' => $e->getMessage()
        ], 500);
    }
}

public function sendMessage(Request $request)
{
    try {
        $request->validate([
            'receiver' => 'required',
            'message' => 'required'
        ]);

        $data = [
            'sender' => Auth::id(),
            'receiver' => $request->receiver,
            'message' => $request->message,
            'created_at' => now()
        ];

        $message = $this->messageService->sendMessage($data);

        return response()->json([
            'success' => true,
            'message' => $message
        ]);

    } catch (\Exception $e) {
        return response()->json([
            'error' => $e->getMessage()
        ], 500);
    }
}
}