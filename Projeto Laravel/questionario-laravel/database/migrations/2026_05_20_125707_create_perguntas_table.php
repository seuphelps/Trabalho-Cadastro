<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
public function up()
{
    Schema::create('perguntas', function (Blueprint $table) {
        $table->id();
        $table->foreignId('questionario_id')->constrained()->onDelete('cascade');
        $table->string('texto');
        $table->timestamps();
    });
};
