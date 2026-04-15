import { createRouter, createWebHashHistory } from 'vue-router'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: () => import('@/layout/LayoutView.vue'),
      meta: {
        requireAuth: true
      },
      redirect: '/welcome',
      children: [
        {
          path: '/welcome',
          name: 'Welcome',
          component: () => import('@/views/WelcomeView.vue'),
          meta: {
            requireAuth: true
          }
        },
        {
          path: '/point/createpoint',
          name: 'CreatePoint',
          component: () => import('@/views/CreatePoint.vue'),
          meta: {
            masterAuth: true
          }
        },
        {
          path: '/prize/createprize',
          name: 'CreatePrize',
          component: () => import('@/views/CreatePrize.vue'),
          meta: {
            masterAuth: true
          }
        },
        {
          path: '/prize/prizeslistgt0',
          name: 'PrizeListGT0',
          component: () => import('@/views/PrizesListGT0.vue'),
          meta: {
            requireAuth: true
          }
        },
        {
          path: '/point/pointlist',
          name: 'PointList',
          component: () => import('@/views/PointList.vue'),
          meta: {
            requireAuth: true
          }
        },
        {
          path: '/lottery',
          name: 'Lottery',
          component: () => import('@/views/LotteryListView.vue'),
          meta: {
            masterAuth: true
          }
        },
        {
          path: '/shici/add',
          name: 'AddShici',
          component: () => import('@/views/AddShiciView.vue'),
          meta: {
            masterAuth: true
          }
        },
        {
          path: '/shici/moxie',
          name: 'MoXie',
          component: () => import('@/views/MoxieView.vue'),
          meta: {
            masterAuth: true
          }
        }
      ]
    },
    {
      path: '/login',
      name: 'Login',
      component: () => import('@/views/LoginUser.vue')
    },
    {
      path: '/404',
      name: 'NotFound',
      component: () => import('@/views/404View.vue')
    },
    {
      path: '/nopermission',
      name: 'NoPermission',
      component: () => import('@/views/NoPermission.vue')
    }
  ]
})

router.beforeEach(async (to, from, next) => {
  const role = localStorage.getItem('pms_role')
  const name = localStorage.getItem('pms_name')
  if (to.matched.length === 0) {
    from.name ? next({ name: from.name }) : next('/404')
    return
  }
  if (to.path === '/login' && name) {
    next({ name: from.name })
    return
  }
  if (to.meta.requireAuth && !name) {
    next({ name: 'Login' })
    return
  }
  if (to.meta.masterAuth && role != 'master') {
    next({ name: 'NoPermission' })
    return
  }

  next()
  return
})

export default router
