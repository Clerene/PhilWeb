<?php
namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;

class Bio extends Authenticatable
{
    public $timestamps = false;
    protected $table = 'bio';
    protected $primaryKey = 'id';

    protected $fillable = [
        'bio',
        'created_at',
        'userId',
    ];
}