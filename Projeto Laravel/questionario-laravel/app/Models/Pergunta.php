<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Pergunta extends Model
{
    protected $fillable = ['questionario_id', 'texto'];

    public function alternativas()
    {
        return $this->hasMany(Alternativa::class);
    }
}
