<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('inquiries', function (Blueprint $table) {
            $table->id();
            $table->string('full_name', 150);
            $table->string('company', 150);
            $table->string('email', 190);
            $table->string('phone', 30)->nullable();
            $table->string('country', 100);
            $table->enum('solution', ['fire', 'microwave', 'leak', 'other']);
            $table->string('project_type', 30)->nullable();
            $table->text('description');
            $table->boolean('consent');
            $table->string('source', 20);
            $table->string('locale', 5);
            $table->string('ip_address', 45)->nullable();
            $table->string('user_agent', 255)->nullable();
            $table->timestamp('handled_at')->nullable();
            $table->timestamps();

            $table->index(['solution', 'created_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('inquiries');
    }
};
