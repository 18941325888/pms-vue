import request from '@/request'

export const createprize = (data) => {
  return request({
    url: '/upload/createprize',
    method: 'post',
    data
  })
}

export const updateprize = (data) => {
  return request({
    url: '/upload/updateprize',
    method: 'post',
    data
  })
}

export const getprize = (data) => {
  return request({
    url: '/prize/getprize',
    method: 'post',
    data
  })
}

export const getprizeslistgt0 = (data) => {
  return request({
    url: '/prize/getprizeslistgt0',
    method: 'post',
    data
  })
}

export const countprizegt0 = (data) => {
  return request({
    url: '/prize/countprizegt0',
    method: 'get',
    data
  })
}

export const delprize = (data) => {
  return request({
    url: '/prize/delprize',
    method: 'post',
    data
  })
}
