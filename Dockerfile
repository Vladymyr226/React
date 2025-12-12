FROM node:16-alpine

ARG REACT_APP_AUTH0_DOMAIN
ARG REACT_APP_AUTH0_CLIENT_ID
ARG REACT_APP_API_URL

WORKDIR /srv/app

COPY . .
RUN export CI=1
RUN npm ci
RUN npm run build


FROM nginx:1.19.8-alpine
WORKDIR /root/
COPY ./ci/docker/default.conf /etc/nginx/conf.d/default.conf

COPY --from=0 /srv/app/build /srv/app
EXPOSE 80
