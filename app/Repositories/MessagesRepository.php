<?php
namespace App\Repositories;

use App\Models\Messages;

class MessagesRepository extends BaseRepository
{
    public function __construct(Messages $model)
    {
        parent::__construct($model);
    }

    public function getConversation($authId, $userId)
    {
        return $this->model
            ->where(function ($q) use ($authId, $userId) {
                $q->where('sender', $authId)
                  ->where('receiver', $userId);
            })
            ->orWhere(function ($q) use ($authId, $userId) {
                $q->where('sender', $userId)
                  ->where('receiver', $authId);
            })
            ->orderBy('id', 'asc')
            ->get();
    }

    public function sendMessage($data)
    {
        return $this->create($data);
    }
}