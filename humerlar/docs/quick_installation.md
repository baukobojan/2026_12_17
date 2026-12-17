# Quick installation

## Install dependencies

  composer install

## Create .env file

Windows:

```cmd
cp .env.example .env
```

Linux:

```bash
cp .env.example .env
```

## Create application key

```bash
php artisan key:generate
```


## Create datbase

```bash
php artisan migrate
```

## Seeding

```bash
php artisan db:seed
```

## Start application

```bash
php artisan serve
```
