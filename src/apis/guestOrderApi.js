import API from './baseUrl'

export const order = (data)=>API.post('/api/order',data)
export const getOrderById =(id) =>API.get(`/api/order/${id}`)