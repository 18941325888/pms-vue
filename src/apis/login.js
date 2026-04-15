import request from '@/request'

export const loginuser = (data) => {
  return request({
    url: 'users/login',
    method: 'post',
    data
  })
}

export const renew_access = (data) => {
  return request({
    url: 'tokens/renew_access',
    method: 'post',
    data
  })
}
