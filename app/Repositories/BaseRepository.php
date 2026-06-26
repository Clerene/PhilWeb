<?php

namespace App\Repositories;

use Illuminate\Database\Eloquent\Model;
use App\Models\Account;

abstract class BaseRepository
{
    protected $model;

    public function __construct(Model $model)
    {
        $this->model = $model;
    }

    public function all()
    {
        return $this->model->all();
    }

    public function find($id)
    {
        return $this->model->find($id);
    }

    public function create(array $data)
    {
        return $this->model->create($data);
    }

    public function update($id, array $data)
    {
        $record = $this->find($id);

        return $record ? tap($record)->update($data) : null;
    }

    public function delete($id)
    {
        $record = $this->find($id);

        return $record ? $record->delete() : false;
    }

}