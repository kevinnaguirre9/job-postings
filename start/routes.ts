/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import router from '@adonisjs/core/services/router'

router.get('/', async () => {
  return {
    hello: 'world',
  }
})

router.post('/job-postings', '#features/job-postings/create-job-posting/create-job-posting.controller.handle');
router.get('/job-types', '#features/job-types/list-job-types.controller.handle');
router.get('/job-functions', '#features/job-functions/list-job-functions.controller.handle');
router.get('/industries', '#features/industries/list-industries.controller.handle');