import { HttpService } from '@nestjs/axios';
import axios, { AxiosInstance, AxiosResponse } from 'axios';
import { Observable } from 'rxjs';

const httpService = new HttpService(axios.create());

export const instance: AxiosInstance = httpService.axiosRef;
export const response: Observable<AxiosResponse<string>> =
  httpService.get<string>('/');
