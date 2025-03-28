/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

//TODO: move routes to the features folder.

import router from '@adonisjs/core/services/router'

router.get('/healtcheck', async () => {
  return {message: 'Up and running'};
});

router.get(
  '/job-types', 
  '#features/job-types/list-job-types.controller.handle'
);
router.get(
  '/job-functions', 
  '#features/job-functions/list-job-functions.controller.handle'
);
router.get(
  '/industries', 
  '#features/industries/list-industries.controller.handle'
);

router.group( () => {
  router.post(
    '/', 
    '#features/job-postings/create-job-posting/create-job-posting.controller.handle'
  );

  router.get(
    '/', 
    '#features/job-postings/list-job-postings/list-job-postings.controller.handle'
  ).as('job-postings.list');
  
  router.get(
    '/:uuid', 
    '#features/job-postings/get-job-posting/get-job-posting-details.controller.handle'
  );
  
  router.patch(
    '/:uuid/publish', 
    '#features/job-postings/publish-job-posting/publish-job-posting.controller.handle'
  ).as('job-postings.publish');
  
  router.patch(
    '/:uuid/archive', 
    '#features/job-postings/archive-job-posting/archive-job-posting.controller.handle'
  ).as('job-postings.archive');

  router.post(
    '/:uuid/notify-job-seekers', 
    '#features/job-alerts/notify-job-seekers-new-open-role/notify-job-seekers.controller.handle'
  ).as('job-postings.notify-job-seekers');

  router.post(
    '/:uuid/attach-document', 
    '#features/job-postings/attach-document/attach-job-posting-document.controller.handle'
  ).as('job-postings.attach-document');

}).prefix('/job-postings');

router.group( () => {

  router.post(
    '/', 
    '#features/candidate/create/create-candidate.controller.handle'
  );

}).prefix('/candidates');