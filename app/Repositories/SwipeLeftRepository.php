<?php

namespace App\Repositories;
use App\Models\SwipeLeft;

class SwipeLeftRepository extends BaseRepository
{
    public function __construct(SwipeLeft $model)
    {
        parent::__construct($model);
    }
}

