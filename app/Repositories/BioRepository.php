<?php

namespace App\Repositories;
use App\Models\Bio;

class BioRepository extends BaseRepository
{
    public function __construct(Bio $model)
    {
        parent::__construct($model);
    }

    public function getBioByUserId($userId)
{
    return $this->model->where('userId', $userId)->get();
}

public function updateBio($userId, $data)
{
   return $this->model
        ->where('userId', $userId)
        ->update($data);
}
}

