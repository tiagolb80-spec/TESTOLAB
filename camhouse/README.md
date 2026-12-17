# Camhouse Android

Primeira versão de interface Android para o sistema Camhouse.

## O que esta versão faz
- Interface Dark Premium.
- Cadastro local de até quatro câmeras (nome, host/IP, porta ONVIF, perfil, usuário e senha).
- Preferência global de gravação: contínua, por movimento ou ambos.
- Cadastro local de perfil de armazenamento S3/R2 (nome, endpoint e bucket).
- Preferências persistidas no aparelho.

## Limitações explícitas da versão 1.0
- Ainda não implementa descoberta ONVIF, obtenção de stream RTSP, reprodução ao vivo ou gravação.
- O formulário de nuvem salva somente o perfil de configuração; não transmite vídeos nem autentica no provedor.
- Não armazena chaves secretas de nuvem. A integração futura deverá usar um serviço intermediário e credenciais protegidas.
- O cadastro local de câmera nesta versão é para preparar a integração; as senhas não devem ser consideradas protegidas por armazenamento seguro.

## Build
O workflow GitHub Actions `.github/workflows/build-apk.yml` compila o APK debug e publica o artefato `Camhouse-APK`.

## Consulta ao cartão SD
- Interface para selecionar câmera, data e intervalo de horário e iniciar consulta das gravações do cartão SD.
- A reprodução real requer ONVIF Profile G (serviços de gravação/replay) ou API específica do fabricante. Compatibilidade ONVIF genérica, por si só, não garante acesso às gravações do cartão.
- A tela nesta etapa prepara o fluxo; busca e reprodução reais dependem de validar o modelo/firmware de cada câmera e implementar o serviço de integração.
