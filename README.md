<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

StarkFantasy MVP Server - A fantasy sports platform backend built with NestJS, supporting both Cricket and Soccer leagues with comprehensive player management, match scheduling, and pool betting features.

## Prerequisites

- Node.js (v18 or higher)
- Docker (for MariaDB database)
- pnpm package manager

## Quick Start

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Setup Database (MariaDB with Docker)

```bash
# Run MariaDB container
docker run --name mariadb-starkfantasy \
  -e MYSQL_ROOT_PASSWORD=password \
  -e MYSQL_DATABASE=StarkFantasy \
  -e MYSQL_USER=starkfantasy \
  -e MYSQL_PASSWORD=password \
  -p 3306:3306 \
  -d mariadb:latest

# Verify container is running
docker ps
```

### 3. Environment Configuration

Create a `.env` file in the root directory:

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=starkfantasy
DB_PASSWORD=password
DB_DATABASE=StarkFantasy

# Application Configuration
PORT=3000
NODE_ENV=development
```

### 4. Initialize Database Schema

```bash
# Run the SQL scripts to create tables
# Use your preferred MySQL client or run:
docker exec -i mariadb-starkfantasy mysql -ustarkfantasy -ppassword StarkFantasy < src/scripts/SoccerDb.sql
```

### 5. Run the Application

```bash
# Development mode with hot reload
pnpm run start:dev

# Production mode
pnpm run start:prod

# Standard development mode
pnpm run start
```

The server will start on `http://localhost:3000`

## API Endpoints

### Cricket Endpoints
- `GET/POST /cricket-match` - Cricket match management
- `GET/POST /cricket-team` - Cricket team management
- `GET/POST /cricket-player` - Cricket player management
- `GET/POST /cricket-pool` - Cricket pool management

### Soccer Endpoints
- `GET/POST /soccer-match` - Soccer match management
- `GET/POST /soccer-player` - Soccer player management
- `GET/POST /soccer-pool` - Soccer pool management
- `GET/POST /soccer-special-bet` - Soccer special betting

### Additional Features
- `GET/POST /player-performance` - Player performance tracking
- `GET/POST /special-bet` - Special betting options
- `GET/POST /player-history` - Player historical data

## Database Management

### Stop/Start Database

```bash
# Stop the database container
docker stop mariadb-starkfantasy

# Start the database container
docker start mariadb-starkfantasy

# Remove the database container (WARNING: This deletes all data)
docker rm mariadb-starkfantasy
```

### Access Database

```bash
# Connect to MariaDB shell
docker exec -it mariadb-starkfantasy mysql -ustarkfantasy -ppassword StarkFantasy

# Or connect with external tools using:
# Host: localhost
# Port: 3306
# Username: starkfantasy
# Password: password
# Database: StarkFantasy
```

## Run tests

```bash
# unit tests
$ pnpm run test

# e2e tests
$ pnpm run test:e2e

# test coverage
$ pnpm run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ pnpm install -g mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).

