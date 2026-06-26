<?php
namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;

class Interest extends Authenticatable
{
    public $timestamps = false;
    protected $table = 'interest';
    protected $primaryKey = 'id';

    protected $fillable = [
        'interest',
        'created_at',
        'userId',
    ];
}