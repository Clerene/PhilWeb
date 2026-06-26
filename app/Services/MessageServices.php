<?php

namespace App\Services;

use App\Repositories\MessagesRepository;
use Illuminate\Support\Facades\Auth;

class MessageServices
{
    protected $messageService;

    public function __construct(MessagesRepository $messageService)
    {
        $this->messageService = $messageService;
    }

    public function getMessages($userId)
    {
        return $this->messageService->getConversation(Auth::id(), $userId);
    }

    public function sendMessage($data)
    {
        return $this->messageService->sendMessage($data);
    }
}