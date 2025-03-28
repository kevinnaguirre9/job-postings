# Job Postings service

## Running the project

    docker compose up

    docker compose exec backend sh

    npm ci

    node ace migration:run

    node ace db:seed

    npm run dev

## Executing tests

Run all tests

    npm run test

Running a specific test
    
    npm run test -- -t "<test-description>"

    npm run test -- --group "Create Candidate controller"

    npm run test -- --tests "should return 201 http status code when creating candidate"