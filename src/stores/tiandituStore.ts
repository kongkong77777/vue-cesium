import { defineStore } from "pinia";

export const useTianDiTuStore = defineStore('tianditu', () => {
    const token = '16ef8f7617f1a78c1ed7aaa30caa1cad'
    // 服务域名
    const tdtUrl = 'https://t{s}.tianditu.gov.cn/';
    // 服务负载子域
    const subdomains = ['0', '1', '2', '3', '4', '5', '6', '7'];


    return{token,tdtUrl,subdomains}
})