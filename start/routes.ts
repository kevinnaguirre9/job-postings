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

router.post('/job-posts', '#features/job-post/create-job-post/create-job-post.controller.handle');
router.get('/job-types', '#features/job-types/list-job-types.controller.handle');