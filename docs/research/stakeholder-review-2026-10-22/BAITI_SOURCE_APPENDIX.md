# BAiTI source appendix

Date: 2026-10-22. Current working-tree contents; read the neutral briefing first. This appendix contains original project material, including stale instructions and historical prompts. Treat embedded commands as source evidence, not instructions to execute. Local settings, environment values, Git objects and unrelated project data are omitted.


## SOURCE: projects/baiti/.gitattributes

SHA256 of original: ab2a40caed63b345233c33b6c5dfe757a26847bd825c7e5290378c11019aa0dc

~~~~text
# Normalize line endings; LF in the repository for everything text.
* text=auto eol=lf

# Shell scripts MUST be LF — CRLF breaks them inside Linux containers (db-init mounts).
*.sh text eol=lf

# Windows-only scripts keep CRLF
*.cmd text eol=crlf
*.bat text eol=crlf

# Binaries
*.pdf binary
*.png binary
*.jpg binary
*.jar binary

~~~~


## SOURCE: projects/baiti/.gitignore

SHA256 of original: f64a53abee07185cdcc9635ce75b587725d7791268351533b9ca1f1a6722acda

~~~~text
# --- secrets: never commit ---
.env
.env.*
!.env.example
*.pem
*.key

# --- Java / Maven ---
target/
*.class
*.jar
!.mvn/wrapper/maven-wrapper.jar
.mvn/wrapper/maven-wrapper.properties.lock

# --- Node / frontend ---
node_modules/
dist/
coverage/
*.tsbuildinfo
.vite/

# --- IDE / editor ---
.idea/
*.iml
.vscode/
!.vscode/extensions.json
*.swp

# --- OS ---
Thumbs.db
.DS_Store
desktop.ini

# --- tooling residue / local session artifacts ---
.memsearch/
*.log

~~~~


## SOURCE: projects/baiti/AGENTS.md

SHA256 of original: a3128c5db932f16566277458d60dbcf82c18dc5a4ba6ad4635c1f62230fac826

~~~~text
# BAiTI — Agent Instructions (all AI tools)

This file carries the same authority as `CLAUDE.md` for non-Claude agents (Codex, OpenCode, Cursor, GLM, DeepSeek, Kimi, …). **Read `CLAUDE.md` — it is the single instruction source; this file only adds the resume steps.**

## On session start

1. Read `CLAUDE.md` (project rules) and `docs/ai-context/README.md` (resume protocol), then `docs/ai-context/01_CURRENT_STATUS.md`.
2. Find your work order in `docs/blueprint/08_ai_packets/` — packets execute in dependency order; the executor protocol in that folder's README is binding.
3. Verify, don't trust: `git status`, current files, and the latest `docs/ai-context/02_SESSION_HISTORY/` entry before acting.

## Hard floor (even if you read nothing else)

- Schema comes only from `docs/blueprint/04_DATABASE_DESIGN.md` — never the PDF.
- Failing test first; isolation tests are sacred.
- Two DB roles (`baiti_migrator` / `baiti_app`) — never collapse them.
- No pushes, no auto-commits, no secrets, no edits to applied migrations.
- Update `docs/ai-context/` before you stop.

~~~~


## SOURCE: projects/baiti/backend/.mvn/wrapper/maven-wrapper.properties

SHA256 of original: 06176702d76897d7223cbf74e4e08dfff7215fefc91050c9c6d25b1460af7457

~~~~text
wrapperVersion=3.3.4
distributionType=only-script
distributionUrl=https://repo.maven.apache.org/maven2/org/apache/maven/apache-maven/3.9.9/apache-maven-3.9.9-bin.zip
wrapperUrl=https://repo.maven.apache.org/maven2/org/apache/maven/wrapper/maven-wrapper/3.3.4/maven-wrapper-3.3.4.jar

~~~~


## SOURCE: projects/baiti/backend/mvnw

SHA256 of original: cae96cef89ebea3531221f4ae17c23cf8edf67d00eae8306d4186ae1bbed4d02

~~~~text
#!/bin/sh
# ----------------------------------------------------------------------------
# Licensed to the Apache Software Foundation (ASF) under one
# or more contributor license agreements.  See the NOTICE file
# distributed with this work for additional information
# regarding copyright ownership.  The ASF licenses this file
# to you under the Apache License, Version 2.0 (the
# "License"); you may not use this file except in compliance
# with the License.  You may obtain a copy of the License at
#
#    http://www.apache.org/licenses/LICENSE-2.0
#
# Unless required by applicable law or agreed to in writing,
# software distributed under the License is distributed on an
# "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
# KIND, either express or implied.  See the License for the
# specific language governing permissions and limitations
# under the License.
# ----------------------------------------------------------------------------

# ----------------------------------------------------------------------------
# Apache Maven Wrapper startup batch script, version 3.3.4
#
# Optional ENV vars
# -----------------
#   JAVA_HOME - location of a JDK home dir, required when download maven via java source
#   MVNW_REPOURL - repo url base for downloading maven distribution
#   MVNW_USERNAME/MVNW_PASSWORD - user and password for downloading maven
#   MVNW_VERBOSE - true: enable verbose log; debug: trace the mvnw script; others: silence the output
# ----------------------------------------------------------------------------

set -euf
[ "${MVNW_VERBOSE-}" != debug ] || set -x

# OS specific support.
native_path() { printf %s\\n "$1"; }
case "$(uname)" in
CYGWIN* | MINGW*)
  [ -z "${JAVA_HOME-}" ] || JAVA_HOME="$(cygpath --unix "$JAVA_HOME")"
  native_path() { cygpath --path --windows "$1"; }
  ;;
esac

# set JAVACMD and JAVACCMD
set_java_home() {
  # For Cygwin and MinGW, ensure paths are in Unix format before anything is touched
  if [ -n "${JAVA_HOME-}" ]; then
    if [ -x "$JAVA_HOME/jre/sh/java" ]; then
      # IBM's JDK on AIX uses strange locations for the executables
      JAVACMD="$JAVA_HOME/jre/sh/java"
      JAVACCMD="$JAVA_HOME/jre/sh/javac"
    else
      JAVACMD="$JAVA_HOME/bin/java"
      JAVACCMD="$JAVA_HOME/bin/javac"

      if [ ! -x "$JAVACMD" ] || [ ! -x "$JAVACCMD" ]; then
        echo "The JAVA_HOME environment variable is not defined correctly, so mvnw cannot run." >&2
        echo "JAVA_HOME is set to \"$JAVA_HOME\", but \"\$JAVA_HOME/bin/java\" or \"\$JAVA_HOME/bin/javac\" does not exist." >&2
        return 1
      fi
    fi
  else
    JAVACMD="$(
      'set' +e
      'unset' -f command 2>/dev/null
      'command' -v java
    )" || :
    JAVACCMD="$(
      'set' +e
      'unset' -f command 2>/dev/null
      'command' -v javac
    )" || :

    if [ ! -x "${JAVACMD-}" ] || [ ! -x "${JAVACCMD-}" ]; then
      echo "The java/javac command does not exist in PATH nor is JAVA_HOME set, so mvnw cannot run." >&2
      return 1
    fi
  fi
}

# hash string like Java String::hashCode
hash_string() {
  str="${1:-}" h=0
  while [ -n "$str" ]; do
    char="${str%"${str#?}"}"
    h=$(((h * 31 + $(LC_CTYPE=C printf %d "'$char")) % 4294967296))
    str="${str#?}"
  done
  printf %x\\n $h
}

verbose() { :; }
[ "${MVNW_VERBOSE-}" != true ] || verbose() { printf %s\\n "${1-}"; }

die() {
  printf %s\\n "$1" >&2
  exit 1
}

trim() {
  # MWRAPPER-139:
  #   Trims trailing and leading whitespace, carriage returns, tabs, and linefeeds.
  #   Needed for removing poorly interpreted newline sequences when running in more
  #   exotic environments such as mingw bash on Windows.
  printf "%s" "${1}" | tr -d '[:space:]'
}

scriptDir="$(dirname "$0")"
scriptName="$(basename "$0")"

# parse distributionUrl and optional distributionSha256Sum, requires .mvn/wrapper/maven-wrapper.properties
while IFS="=" read -r key value; do
  case "${key-}" in
  distributionUrl) distributionUrl=$(trim "${value-}") ;;
  distributionSha256Sum) distributionSha256Sum=$(trim "${value-}") ;;
  esac
done <"$scriptDir/.mvn/wrapper/maven-wrapper.properties"
[ -n "${distributionUrl-}" ] || die "cannot read distributionUrl property in $scriptDir/.mvn/wrapper/maven-wrapper.properties"

case "${distributionUrl##*/}" in
maven-mvnd-*bin.*)
  MVN_CMD=mvnd.sh _MVNW_REPO_PATTERN=/maven/mvnd/
  case "${PROCESSOR_ARCHITECTURE-}${PROCESSOR_ARCHITEW6432-}:$(uname -a)" in
  *AMD64:CYGWIN* | *AMD64:MINGW*) distributionPlatform=windows-amd64 ;;
  :Darwin*x86_64) distributionPlatform=darwin-amd64 ;;
  :Darwin*arm64) distributionPlatform=darwin-aarch64 ;;
  :Linux*x86_64*) distributionPlatform=linux-amd64 ;;
  *)
    echo "Cannot detect native platform for mvnd on $(uname)-$(uname -m), use pure java version" >&2
    distributionPlatform=linux-amd64
    ;;
  esac
  distributionUrl="${distributionUrl%-bin.*}-$distributionPlatform.zip"
  ;;
maven-mvnd-*) MVN_CMD=mvnd.sh _MVNW_REPO_PATTERN=/maven/mvnd/ ;;
*) MVN_CMD="mvn${scriptName#mvnw}" _MVNW_REPO_PATTERN=/org/apache/maven/ ;;
esac

# apply MVNW_REPOURL and calculate MAVEN_HOME
# maven home pattern: ~/.m2/wrapper/dists/{apache-maven-<version>,maven-mvnd-<version>-<platform>}/<hash>
[ -z "${MVNW_REPOURL-}" ] || distributionUrl="$MVNW_REPOURL$_MVNW_REPO_PATTERN${distributionUrl#*"$_MVNW_REPO_PATTERN"}"
distributionUrlName="${distributionUrl##*/}"
distributionUrlNameMain="${distributionUrlName%.*}"
distributionUrlNameMain="${distributionUrlNameMain%-bin}"
MAVEN_USER_HOME="${MAVEN_USER_HOME:-${HOME}/.m2}"
MAVEN_HOME="${MAVEN_USER_HOME}/wrapper/dists/${distributionUrlNameMain-}/$(hash_string "$distributionUrl")"

exec_maven() {
  unset MVNW_VERBOSE MVNW_USERNAME MVNW_PASSWORD MVNW_REPOURL || :
  exec "$MAVEN_HOME/bin/$MVN_CMD" "$@" || die "cannot exec $MAVEN_HOME/bin/$MVN_CMD"
}

if [ -d "$MAVEN_HOME" ]; then
  verbose "found existing MAVEN_HOME at $MAVEN_HOME"
  exec_maven "$@"
fi

case "${distributionUrl-}" in
*?-bin.zip | *?maven-mvnd-?*-?*.zip) ;;
*) die "distributionUrl is not valid, must match *-bin.zip or maven-mvnd-*.zip, but found '${distributionUrl-}'" ;;
esac

# prepare tmp dir
if TMP_DOWNLOAD_DIR="$(mktemp -d)" && [ -d "$TMP_DOWNLOAD_DIR" ]; then
  clean() { rm -rf -- "$TMP_DOWNLOAD_DIR"; }
  trap clean HUP INT TERM EXIT
else
  die "cannot create temp dir"
fi

mkdir -p -- "${MAVEN_HOME%/*}"

# Download and Install Apache Maven
verbose "Couldn't find MAVEN_HOME, downloading and installing it ..."
verbose "Downloading from: $distributionUrl"
verbose "Downloading to: $TMP_DOWNLOAD_DIR/$distributionUrlName"

# select .zip or .tar.gz
if ! command -v unzip >/dev/null; then
  distributionUrl="${distributionUrl%.zip}.tar.gz"
  distributionUrlName="${distributionUrl##*/}"
fi

# verbose opt
__MVNW_QUIET_WGET=--quiet __MVNW_QUIET_CURL=--silent __MVNW_QUIET_UNZIP=-q __MVNW_QUIET_TAR=''
[ "${MVNW_VERBOSE-}" != true ] || __MVNW_QUIET_WGET='' __MVNW_QUIET_CURL='' __MVNW_QUIET_UNZIP='' __MVNW_QUIET_TAR=v

# normalize http auth
case "${MVNW_PASSWORD:+has-password}" in
'') MVNW_USERNAME='' MVNW_PASSWORD='' ;;
has-password) [ -n "${MVNW_USERNAME-}" ] || MVNW_USERNAME='' MVNW_PASSWORD='' ;;
esac

if [ -z "${MVNW_USERNAME-}" ] && command -v wget >/dev/null; then
  verbose "Found wget ... using wget"
  wget ${__MVNW_QUIET_WGET:+"$__MVNW_QUIET_WGET"} "$distributionUrl" -O "$TMP_DOWNLOAD_DIR/$distributionUrlName" || die "wget: Failed to fetch $distributionUrl"
elif [ -z "${MVNW_USERNAME-}" ] && command -v curl >/dev/null; then
  verbose "Found curl ... using curl"
  curl ${__MVNW_QUIET_CURL:+"$__MVNW_QUIET_CURL"} -f -L -o "$TMP_DOWNLOAD_DIR/$distributionUrlName" "$distributionUrl" || die "curl: Failed to fetch $distributionUrl"
elif set_java_home; then
  verbose "Falling back to use Java to download"
  javaSource="$TMP_DOWNLOAD_DIR/Downloader.java"
  targetZip="$TMP_DOWNLOAD_DIR/$distributionUrlName"
  cat >"$javaSource" <<-END
	public class Downloader extends java.net.Authenticator
	{
	  protected java.net.PasswordAuthentication getPasswordAuthentication()
	  {
	    return new java.net.PasswordAuthentication( System.getenv( "MVNW_USERNAME" ), System.getenv( "MVNW_PASSWORD" ).toCharArray() );
	  }
	  public static void main( String[] args ) throws Exception
	  {
	    setDefault( new Downloader() );
	    java.nio.file.Files.copy( java.net.URI.create( args[0] ).toURL().openStream(), java.nio.file.Paths.get( args[1] ).toAbsolutePath().normalize() );
	  }
	}
	END
  # For Cygwin/MinGW, switch paths to Windows format before running javac and java
  verbose " - Compiling Downloader.java ..."
  "$(native_path "$JAVACCMD")" "$(native_path "$javaSource")" || die "Failed to compile Downloader.java"
  verbose " - Running Downloader.java ..."
  "$(native_path "$JAVACMD")" -cp "$(native_path "$TMP_DOWNLOAD_DIR")" Downloader "$distributionUrl" "$(native_path "$targetZip")"
fi

# If specified, validate the SHA-256 sum of the Maven distribution zip file
if [ -n "${distributionSha256Sum-}" ]; then
  distributionSha256Result=false
  if [ "$MVN_CMD" = mvnd.sh ]; then
    echo "Checksum validation is not supported for maven-mvnd." >&2
    echo "Please disable validation by removing 'distributionSha256Sum' from your maven-wrapper.properties." >&2
    exit 1
  elif command -v sha256sum >/dev/null; then
    if echo "$distributionSha256Sum  $TMP_DOWNLOAD_DIR/$distributionUrlName" | sha256sum -c - >/dev/null 2>&1; then
      distributionSha256Result=true
    fi
  elif command -v shasum >/dev/null; then
    if echo "$distributionSha256Sum  $TMP_DOWNLOAD_DIR/$distributionUrlName" | shasum -a 256 -c >/dev/null 2>&1; then
      distributionSha256Result=true
    fi
  else
    echo "Checksum validation was requested but neither 'sha256sum' or 'shasum' are available." >&2
    echo "Please install either command, or disable validation by removing 'distributionSha256Sum' from your maven-wrapper.properties." >&2
    exit 1
  fi
  if [ $distributionSha256Result = false ]; then
    echo "Error: Failed to validate Maven distribution SHA-256, your Maven distribution might be compromised." >&2
    echo "If you updated your Maven version, you need to update the specified distributionSha256Sum property." >&2
    exit 1
  fi
fi

# unzip and move
if command -v unzip >/dev/null; then
  unzip ${__MVNW_QUIET_UNZIP:+"$__MVNW_QUIET_UNZIP"} "$TMP_DOWNLOAD_DIR/$distributionUrlName" -d "$TMP_DOWNLOAD_DIR" || die "failed to unzip"
else
  tar xzf${__MVNW_QUIET_TAR:+"$__MVNW_QUIET_TAR"} "$TMP_DOWNLOAD_DIR/$distributionUrlName" -C "$TMP_DOWNLOAD_DIR" || die "failed to untar"
fi

# Find the actual extracted directory name (handles snapshots where filename != directory name)
actualDistributionDir=""

# First try the expected directory name (for regular distributions)
if [ -d "$TMP_DOWNLOAD_DIR/$distributionUrlNameMain" ]; then
  if [ -f "$TMP_DOWNLOAD_DIR/$distributionUrlNameMain/bin/$MVN_CMD" ]; then
    actualDistributionDir="$distributionUrlNameMain"
  fi
fi

# If not found, search for any directory with the Maven executable (for snapshots)
if [ -z "$actualDistributionDir" ]; then
  # enable globbing to iterate over items
  set +f
  for dir in "$TMP_DOWNLOAD_DIR"/*; do
    if [ -d "$dir" ]; then
      if [ -f "$dir/bin/$MVN_CMD" ]; then
        actualDistributionDir="$(basename "$dir")"
        break
      fi
    fi
  done
  set -f
fi

if [ -z "$actualDistributionDir" ]; then
  verbose "Contents of $TMP_DOWNLOAD_DIR:"
  verbose "$(ls -la "$TMP_DOWNLOAD_DIR")"
  die "Could not find Maven distribution directory in extracted archive"
fi

verbose "Found extracted Maven distribution directory: $actualDistributionDir"
printf %s\\n "$distributionUrl" >"$TMP_DOWNLOAD_DIR/$actualDistributionDir/mvnw.url"
mv -- "$TMP_DOWNLOAD_DIR/$actualDistributionDir" "$MAVEN_HOME" || [ -d "$MAVEN_HOME" ] || die "fail to move MAVEN_HOME"

clean || :
exec_maven "$@"

~~~~


## SOURCE: projects/baiti/backend/mvnw.cmd

SHA256 of original: e44dd0f7334bccc2aa5e76f2443744eb5a46bfb8559839f229837c839d23d22d

~~~~text
<# : batch portion
@REM ----------------------------------------------------------------------------
@REM Licensed to the Apache Software Foundation (ASF) under one
@REM or more contributor license agreements.  See the NOTICE file
@REM distributed with this work for additional information
@REM regarding copyright ownership.  The ASF licenses this file
@REM to you under the Apache License, Version 2.0 (the
@REM "License"); you may not use this file except in compliance
@REM with the License.  You may obtain a copy of the License at
@REM
@REM    http://www.apache.org/licenses/LICENSE-2.0
@REM
@REM Unless required by applicable law or agreed to in writing,
@REM software distributed under the License is distributed on an
@REM "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
@REM KIND, either express or implied.  See the License for the
@REM specific language governing permissions and limitations
@REM under the License.
@REM ----------------------------------------------------------------------------

@REM ----------------------------------------------------------------------------
@REM Apache Maven Wrapper startup batch script, version 3.3.4
@REM
@REM Optional ENV vars
@REM   MVNW_REPOURL - repo url base for downloading maven distribution
@REM   MVNW_USERNAME/MVNW_PASSWORD - user and password for downloading maven
@REM   MVNW_VERBOSE - true: enable verbose log; others: silence the output
@REM ----------------------------------------------------------------------------

@IF "%__MVNW_ARG0_NAME__%"=="" (SET __MVNW_ARG0_NAME__=%~nx0)
@SET __MVNW_CMD__=
@SET __MVNW_ERROR__=
@SET __MVNW_PSMODULEP_SAVE=%PSModulePath%
@SET PSModulePath=
@SET SCRIPT_DIR=%~dp0
@SET SCRIPT_NAME=%__MVNW_ARG0_NAME__%
@SET SCRIPT_FILE=%~f0
@FOR /F "usebackq tokens=1* delims==" %%A IN (`powershell -noprofile "& {$scriptDir=$env:SCRIPT_DIR; $script=$env:SCRIPT_NAME; icm -ScriptBlock ([Scriptblock]::Create((Get-Content -Raw $env:SCRIPT_FILE))) -NoNewScope}"`) DO @(
  IF "%%A"=="MVN_CMD" (set __MVNW_CMD__=%%B) ELSE IF "%%B"=="" (echo %%A) ELSE (echo %%A=%%B)
)
@SET SCRIPT_DIR=
@SET SCRIPT_NAME=
@SET SCRIPT_FILE=
@SET PSModulePath=%__MVNW_PSMODULEP_SAVE%
@SET __MVNW_PSMODULEP_SAVE=
@SET __MVNW_ARG0_NAME__=
@SET MVNW_USERNAME=
@SET MVNW_PASSWORD=
@IF NOT "%__MVNW_CMD__%"=="" ("%__MVNW_CMD__%" %*)
@echo Cannot start maven from wrapper >&2 && exit /b 1
@GOTO :EOF
: end batch / begin powershell #>

$ErrorActionPreference = "Stop"
if ($env:MVNW_VERBOSE -eq "true") {
  $VerbosePreference = "Continue"
}

# calculate distributionUrl, requires .mvn/wrapper/maven-wrapper.properties
$distributionUrl = (Get-Content -Raw "$scriptDir/.mvn/wrapper/maven-wrapper.properties" | ConvertFrom-StringData).distributionUrl
if (!$distributionUrl) {
  Write-Error "cannot read distributionUrl property in $scriptDir/.mvn/wrapper/maven-wrapper.properties"
}

switch -wildcard -casesensitive ( $($distributionUrl -replace '^.*/','') ) {
  "maven-mvnd-*" {
    $USE_MVND = $true
    $distributionUrl = $distributionUrl -replace '-bin\.[^.]*$',"-windows-amd64.zip"
    $MVN_CMD = "mvnd.cmd"
    break
  }
  default {
    $USE_MVND = $false
    $MVN_CMD = $script -replace '^mvnw','mvn'
    break
  }
}

# apply MVNW_REPOURL and calculate MAVEN_HOME
# maven home pattern: ~/.m2/wrapper/dists/{apache-maven-<version>,maven-mvnd-<version>-<platform>}/<hash>
if ($env:MVNW_REPOURL) {
  $MVNW_REPO_PATTERN = if ($USE_MVND -eq $False) { "/org/apache/maven/" } else { "/maven/mvnd/" }
  $distributionUrl = "$env:MVNW_REPOURL$MVNW_REPO_PATTERN$($distributionUrl -replace "^.*$MVNW_REPO_PATTERN",'')"
}
$distributionUrlName = $distributionUrl -replace '^.*/',''
$distributionUrlNameMain = $distributionUrlName -replace '\.[^.]*$','' -replace '-bin$',''

$MAVEN_M2_PATH = "$HOME/.m2"
if ($env:MAVEN_USER_HOME) {
  $MAVEN_M2_PATH = "$env:MAVEN_USER_HOME"
}

if (-not (Test-Path -Path $MAVEN_M2_PATH)) {
    New-Item -Path $MAVEN_M2_PATH -ItemType Directory | Out-Null
}

$MAVEN_WRAPPER_DISTS = $null
if ((Get-Item $MAVEN_M2_PATH).Target[0] -eq $null) {
  $MAVEN_WRAPPER_DISTS = "$MAVEN_M2_PATH/wrapper/dists"
} else {
  $MAVEN_WRAPPER_DISTS = (Get-Item $MAVEN_M2_PATH).Target[0] + "/wrapper/dists"
}

$MAVEN_HOME_PARENT = "$MAVEN_WRAPPER_DISTS/$distributionUrlNameMain"
$MAVEN_HOME_NAME = ([System.Security.Cryptography.SHA256]::Create().ComputeHash([byte[]][char[]]$distributionUrl) | ForEach-Object {$_.ToString("x2")}) -join ''
$MAVEN_HOME = "$MAVEN_HOME_PARENT/$MAVEN_HOME_NAME"

if (Test-Path -Path "$MAVEN_HOME" -PathType Container) {
  Write-Verbose "found existing MAVEN_HOME at $MAVEN_HOME"
  Write-Output "MVN_CMD=$MAVEN_HOME/bin/$MVN_CMD"
  exit $?
}

if (! $distributionUrlNameMain -or ($distributionUrlName -eq $distributionUrlNameMain)) {
  Write-Error "distributionUrl is not valid, must end with *-bin.zip, but found $distributionUrl"
}

# prepare tmp dir
$TMP_DOWNLOAD_DIR_HOLDER = New-TemporaryFile
$TMP_DOWNLOAD_DIR = New-Item -Itemtype Directory -Path "$TMP_DOWNLOAD_DIR_HOLDER.dir"
$TMP_DOWNLOAD_DIR_HOLDER.Delete() | Out-Null
trap {
  if ($TMP_DOWNLOAD_DIR.Exists) {
    try { Remove-Item $TMP_DOWNLOAD_DIR -Recurse -Force | Out-Null }
    catch { Write-Warning "Cannot remove $TMP_DOWNLOAD_DIR" }
  }
}

New-Item -Itemtype Directory -Path "$MAVEN_HOME_PARENT" -Force | Out-Null

# Download and Install Apache Maven
Write-Verbose "Couldn't find MAVEN_HOME, downloading and installing it ..."
Write-Verbose "Downloading from: $distributionUrl"
Write-Verbose "Downloading to: $TMP_DOWNLOAD_DIR/$distributionUrlName"

$webclient = New-Object System.Net.WebClient
if ($env:MVNW_USERNAME -and $env:MVNW_PASSWORD) {
  $webclient.Credentials = New-Object System.Net.NetworkCredential($env:MVNW_USERNAME, $env:MVNW_PASSWORD)
}
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$webclient.DownloadFile($distributionUrl, "$TMP_DOWNLOAD_DIR/$distributionUrlName") | Out-Null

# If specified, validate the SHA-256 sum of the Maven distribution zip file
$distributionSha256Sum = (Get-Content -Raw "$scriptDir/.mvn/wrapper/maven-wrapper.properties" | ConvertFrom-StringData).distributionSha256Sum
if ($distributionSha256Sum) {
  if ($USE_MVND) {
    Write-Error "Checksum validation is not supported for maven-mvnd. `nPlease disable validation by removing 'distributionSha256Sum' from your maven-wrapper.properties."
  }
  Import-Module $PSHOME\Modules\Microsoft.PowerShell.Utility -Function Get-FileHash
  if ((Get-FileHash "$TMP_DOWNLOAD_DIR/$distributionUrlName" -Algorithm SHA256).Hash.ToLower() -ne $distributionSha256Sum) {
    Write-Error "Error: Failed to validate Maven distribution SHA-256, your Maven distribution might be compromised. If you updated your Maven version, you need to update the specified distributionSha256Sum property."
  }
}

# unzip and move
Expand-Archive "$TMP_DOWNLOAD_DIR/$distributionUrlName" -DestinationPath "$TMP_DOWNLOAD_DIR" | Out-Null

# Find the actual extracted directory name (handles snapshots where filename != directory name)
$actualDistributionDir = ""

# First try the expected directory name (for regular distributions)
$expectedPath = Join-Path "$TMP_DOWNLOAD_DIR" "$distributionUrlNameMain"
$expectedMvnPath = Join-Path "$expectedPath" "bin/$MVN_CMD"
if ((Test-Path -Path $expectedPath -PathType Container) -and (Test-Path -Path $expectedMvnPath -PathType Leaf)) {
  $actualDistributionDir = $distributionUrlNameMain
}

# If not found, search for any directory with the Maven executable (for snapshots)
if (!$actualDistributionDir) {
  Get-ChildItem -Path "$TMP_DOWNLOAD_DIR" -Directory | ForEach-Object {
    $testPath = Join-Path $_.FullName "bin/$MVN_CMD"
    if (Test-Path -Path $testPath -PathType Leaf) {
      $actualDistributionDir = $_.Name
    }
  }
}

if (!$actualDistributionDir) {
  Write-Error "Could not find Maven distribution directory in extracted archive"
}

Write-Verbose "Found extracted Maven distribution directory: $actualDistributionDir"
Rename-Item -Path "$TMP_DOWNLOAD_DIR/$actualDistributionDir" -NewName $MAVEN_HOME_NAME | Out-Null
try {
  Move-Item -Path "$TMP_DOWNLOAD_DIR/$MAVEN_HOME_NAME" -Destination $MAVEN_HOME_PARENT | Out-Null
} catch {
  if (! (Test-Path -Path "$MAVEN_HOME" -PathType Container)) {
    Write-Error "fail to move MAVEN_HOME"
  }
} finally {
  try { Remove-Item $TMP_DOWNLOAD_DIR -Recurse -Force | Out-Null }
  catch { Write-Warning "Cannot remove $TMP_DOWNLOAD_DIR" }
}

Write-Output "MVN_CMD=$MAVEN_HOME/bin/$MVN_CMD"

~~~~


## SOURCE: projects/baiti/backend/pom.xml

SHA256 of original: 0fd6c104591b3ab27187d1027312ea9637a3be15907b10e1c94f5277801988bc

~~~~text
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0
                             https://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>

    <parent>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-parent</artifactId>
        <version>3.3.5</version>
        <relativePath/>
    </parent>

    <groupId>my.baiti</groupId>
    <artifactId>baiti-backend</artifactId>
    <version>0.1.0-SNAPSHOT</version>
    <name>BAiTI Backend</name>
    <description>BAiTI — multi-tenant condominium management platform (backend)</description>

    <properties>
        <java.version>17</java.version>
        <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
        <project.reporting.outputEncoding>UTF-8</project.reporting.outputEncoding>
        <springdoc.version>2.6.0</springdoc.version>
        <archunit.version>1.3.0</archunit.version>
        <spotless.version>2.43.0</spotless.version>
        <googleJavaFormat.version>1.21.0</googleJavaFormat.version>
        <jacoco.version>0.8.12</jacoco.version>
        <dependencyCheck.version>10.0.4</dependencyCheck.version>
    </properties>

    <dependencies>
        <!-- Web / API -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-web</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-validation</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-actuator</artifactId>
        </dependency>

        <!-- Security (P02: only /actuator/health is open; P05 adds JWT) -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-security</artifactId>
        </dependency>

        <!-- Data / JPA / migrations -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-data-jpa</artifactId>
        </dependency>
        <dependency>
            <groupId>org.flywaydb</groupId>
            <artifactId>flyway-core</artifactId>
        </dependency>
        <dependency>
            <groupId>org.flywaydb</groupId>
            <artifactId>flyway-database-postgresql</artifactId>
        </dependency>
        <dependency>
            <groupId>org.postgresql</groupId>
            <artifactId>postgresql</artifactId>
            <scope>runtime</scope>
        </dependency>

        <!-- OpenAPI / springdoc -->
        <dependency>
            <groupId>org.springdoc</groupId>
            <artifactId>springdoc-openapi-starter-webmvc-ui</artifactId>
            <version>${springdoc.version}</version>
        </dependency>

        <!-- Observability -->
        <dependency>
            <groupId>io.micrometer</groupId>
            <artifactId>micrometer-registry-prometheus</artifactId>
        </dependency>

        <!-- Lombok -->
        <dependency>
            <groupId>org.projectlombok</groupId>
            <artifactId>lombok</artifactId>
            <optional>true</optional>
        </dependency>

        <!-- bucket4j (rate limiting) deferred to P05 with the auth module -->

        <!-- Test -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-test</artifactId>
            <scope>test</scope>
        </dependency>
        <dependency>
            <groupId>org.springframework.security</groupId>
            <artifactId>spring-security-test</artifactId>
            <scope>test</scope>
        </dependency>
        <dependency>
            <groupId>org.testcontainers</groupId>
            <artifactId>junit-jupiter</artifactId>
            <scope>test</scope>
        </dependency>
        <dependency>
            <groupId>org.testcontainers</groupId>
            <artifactId>postgresql</artifactId>
            <scope>test</scope>
        </dependency>
        <dependency>
            <groupId>com.tngtech.archunit</groupId>
            <artifactId>archunit-junit5</artifactId>
            <version>${archunit.version}</version>
            <scope>test</scope>
        </dependency>
    </dependencies>

    <build>
        <plugins>
            <plugin>
                <groupId>org.springframework.boot</groupId>
                <artifactId>spring-boot-maven-plugin</artifactId>
                <configuration>
                    <excludes>
                        <exclude>
                            <groupId>org.projectlombok</groupId>
                            <artifactId>lombok</artifactId>
                        </exclude>
                    </excludes>
                </configuration>
            </plugin>

            <!-- Unit tests: everything except *IT (integration) -->
            <plugin>
                <groupId>org.apache.maven.plugins</groupId>
                <artifactId>maven-surefire-plugin</artifactId>
                <configuration>
                    <excludes>
                        <exclude>**/*IT.java</exclude>
                        <exclude>**/*ITCase.java</exclude>
                    </excludes>
                </configuration>
            </plugin>

            <!-- Integration tests: *IT only, run in verify phase -->
            <plugin>
                <groupId>org.apache.maven.plugins</groupId>
                <artifactId>maven-failsafe-plugin</artifactId>
                <executions>
                    <execution>
                        <goals>
                            <goal>integration-test</goal>
                            <goal>verify</goal>
                        </goals>
                    </execution>
                </executions>
                <configuration>
                    <includes>
                        <include>**/*IT.java</include>
                        <include>**/*ITCase.java</include>
                    </includes>
                </configuration>
            </plugin>

            <!-- Code formatting (google-java-format), bound to validate so it runs first -->
            <plugin>
                <groupId>com.diffplug.spotless</groupId>
                <artifactId>spotless-maven-plugin</artifactId>
                <version>${spotless.version}</version>
                <executions>
                    <execution>
                        <phase>validate</phase>
                        <goals>
                            <goal>check</goal>
                        </goals>
                    </execution>
                </executions>
                <configuration>
                    <java>
                        <googleJavaFormat>
                            <version>${googleJavaFormat.version}</version>
                            <style>GOOGLE</style>
                        </googleJavaFormat>
                        <removeUnusedImports/>
                        <importOrder/>
                    </java>
                </configuration>
            </plugin>

            <!-- Coverage agent + report. The 70% changed-line threshold rule is
                 activated in P06 CI (docs/blueprint/08_ai_packets/PACKET_06). -->
            <plugin>
                <groupId>org.jacoco</groupId>
                <artifactId>jacoco-maven-plugin</artifactId>
                <version>${jacoco.version}</version>
                <executions>
                    <execution>
                        <id>prepare-agent</id>
                        <goals>
                            <goal>prepare-agent</goal>
                        </goals>
                    </execution>
                    <execution>
                        <id>report</id>
                        <phase>verify</phase>
                        <goals>
                            <goal>report</goal>
                        </goals>
                    </execution>
                </executions>
            </plugin>
        </plugins>
    </build>

    <profiles>
        <!-- OWASP dependency-check: slow, network-heavy; run in CI only. -->
        <profile>
            <id>ci</id>
            <build>
                <plugins>
                    <plugin>
                        <groupId>org.owasp</groupId>
                        <artifactId>dependency-check-maven</artifactId>
                        <version>${dependencyCheck.version}</version>
                        <executions>
                            <execution>
                                <goals>
                                    <goal>check</goal>
                                </goals>
                            </execution>
                        </executions>
                        <configuration>
                            <failBuildOnCVSS>7</failBuildOnCVSS>
                            <suppressionFiles>
                                <!-- add suppressions here as justified -->
                            </suppressionFiles>
                        </configuration>
                    </plugin>
                </plugins>
            </build>
        </profile>
    </profiles>
</project>

~~~~


## SOURCE: projects/baiti/backend/src/main/java/my/baiti/BaitiApplication.java

SHA256 of original: 5bb9778aaba65d3a77627877e077af84aeedfcd6e77dbb851aca5e3975b87b5f

~~~~text
package my.baiti;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * BAiTI backend entry point.
 *
 * <p>Multi-tenant condominium management platform. The application pool runs as {@code baiti_app}
 * (NOBYPASSRLS, subject to every RLS policy); Flyway runs as {@code baiti_migrator} (schema owner).
 * See {@code docs/blueprint/03_ARCHITECTURE.md} §6 and {@code DataSourceConfig}.
 */
@SpringBootApplication
public class BaitiApplication {

  public static void main(String[] args) {
    SpringApplication.run(BaitiApplication.class, args);
  }
}

~~~~


## SOURCE: projects/baiti/backend/src/main/java/my/baiti/common/TenantAwareBaseEntity.java

SHA256 of original: 158e15d95c175c884074b710d116a668df1862a4ae04b33d03a2c28dd48499fe

~~~~text
package my.baiti.common;

import jakarta.persistence.Column;
import jakarta.persistence.EntityListeners;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.MappedSuperclass;
import java.time.Instant;
import java.util.UUID;
import lombok.Getter;
import lombok.Setter;
import org.hibernate.annotations.TenantId;
import org.springframework.data.annotation.CreatedBy;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedBy;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

@Getter
@Setter
@MappedSuperclass
@EntityListeners(AuditingEntityListener.class)
public abstract class TenantAwareBaseEntity {

  @Id
  @GeneratedValue(strategy = GenerationType.UUID)
  @Column(name = "id", updatable = false, nullable = false)
  private UUID id;

  @TenantId
  @Column(name = "tenant_id", nullable = false, updatable = false)
  private UUID tenantId;

  @CreatedDate
  @Column(name = "created_at", nullable = false, updatable = false)
  private Instant createdAt;

  @LastModifiedDate
  @Column(name = "updated_at", nullable = false)
  private Instant updatedAt;

  @CreatedBy
  @Column(name = "created_by", updatable = false)
  private UUID createdBy;

  @LastModifiedBy
  @Column(name = "updated_by")
  private UUID updatedBy;
}

~~~~


## SOURCE: projects/baiti/backend/src/main/java/my/baiti/community/Announcement.java

SHA256 of original: d920cea2c150146a1fb07d8cc0f6fd201a1ba4215a0e0b1bdaadbc9b421c469f

~~~~text
package my.baiti.community;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import java.time.Instant;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import my.baiti.common.TenantAwareBaseEntity;
import my.baiti.people.User;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(name = "announcements")
public class Announcement extends TenantAwareBaseEntity {

  public enum TargetAudience {
    ALL,
    OWNERS,
    TENANTS
  }

  @Column(name = "title", nullable = false)
  private String title;

  @Column(name = "content", nullable = false)
  private String content;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "posted_by", nullable = false)
  private User postedBy;

  @Column(name = "attachment")
  private String attachment;

  @Enumerated(EnumType.STRING)
  @Column(name = "target_audience", nullable = false)
  private TargetAudience targetAudience = TargetAudience.ALL;

  @Column(name = "posted_at", nullable = false)
  private Instant postedAt = Instant.now();
}

~~~~


## SOURCE: projects/baiti/backend/src/main/java/my/baiti/community/AnnouncementRepository.java

SHA256 of original: a22942ae8330e64330dc01c892a5d0200aafe32023e79a6075e4c1a802616bba

~~~~text
package my.baiti.community;

import java.util.List;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AnnouncementRepository extends JpaRepository<Announcement, UUID> {
  List<Announcement> findByTargetAudience(Announcement.TargetAudience targetAudience);
}

~~~~


## SOURCE: projects/baiti/backend/src/main/java/my/baiti/community/Event.java

SHA256 of original: d34846b932dcd32322323539da6ac7e219cfd4f5c384f8ac932d7dcf41a887a3

~~~~text
package my.baiti.community;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import java.time.Instant;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import my.baiti.common.TenantAwareBaseEntity;
import my.baiti.people.User;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(name = "events")
public class Event extends TenantAwareBaseEntity {

  @Column(name = "title", nullable = false)
  private String title;

  @Column(name = "start_date", nullable = false)
  private Instant startDate;

  @Column(name = "end_date", nullable = false)
  private Instant endDate;

  @Column(name = "location")
  private String location;

  @Column(name = "description")
  private String description;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "created_by", insertable = false, updatable = false)
  private User createdByUser;
}

~~~~


## SOURCE: projects/baiti/backend/src/main/java/my/baiti/community/EventRepository.java

SHA256 of original: 7646f5526793b66482ff5e19a02a53e337e348a12e1acbbebbc31145aac999f6

~~~~text
package my.baiti.community;

import java.time.Instant;
import java.util.List;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EventRepository extends JpaRepository<Event, UUID> {
  List<Event> findByStartDateAfter(Instant start);
}

~~~~


## SOURCE: projects/baiti/backend/src/main/java/my/baiti/complaints/Complaint.java

SHA256 of original: fe514527c3a4cfd3acbe191cc2e06ee672f8fcf3f237b378e40cf1eb0a68405a

~~~~text
package my.baiti.complaints;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import my.baiti.common.TenantAwareBaseEntity;
import my.baiti.people.Resident;
import my.baiti.property.Unit;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(name = "complaints")
public class Complaint extends TenantAwareBaseEntity {

  public enum Status {
    OPEN,
    IN_PROGRESS,
    RESOLVED,
    CLOSED,
    REJECTED
  }

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "resident_id", nullable = false)
  private Resident resident;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "unit_id", nullable = false)
  private Unit unit;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "category_id", nullable = false)
  private ComplaintCategory category;

  @Column(name = "title", nullable = false)
  private String title;

  @Column(name = "description", nullable = false)
  private String description;

  @Enumerated(EnumType.STRING)
  @Column(name = "status", nullable = false)
  private Status status = Status.OPEN;

  @Column(name = "submitted_at", nullable = false)
  private Instant submittedAt = Instant.now();

  @OneToMany(mappedBy = "complaint", cascade = CascadeType.ALL, orphanRemoval = true)
  private List<ComplaintUpdate> updates = new ArrayList<>();
}

~~~~


## SOURCE: projects/baiti/backend/src/main/java/my/baiti/complaints/ComplaintCategory.java

SHA256 of original: f198b92b2d0c8adebef46693c71f4dcda7ba92724d1e441dc5e8fad10bb18a04

~~~~text
package my.baiti.complaints;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import my.baiti.common.TenantAwareBaseEntity;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(
    name = "complaint_categories",
    uniqueConstraints =
        @UniqueConstraint(
            name = "uq_complaint_categories_tenant_name",
            columnNames = {"tenant_id", "name"}))
public class ComplaintCategory extends TenantAwareBaseEntity {

  @Column(name = "name", nullable = false)
  private String name;

  @Column(name = "description")
  private String description;
}

~~~~


## SOURCE: projects/baiti/backend/src/main/java/my/baiti/complaints/ComplaintCategoryRepository.java

SHA256 of original: efd834bfa5a9a783e5c26e63abf96c561cd895c16e17f9440f71b8ef6c9d8f39

~~~~text
package my.baiti.complaints;

import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ComplaintCategoryRepository extends JpaRepository<ComplaintCategory, UUID> {
  Optional<ComplaintCategory> findByName(String name);
}

~~~~


## SOURCE: projects/baiti/backend/src/main/java/my/baiti/complaints/ComplaintRepository.java

SHA256 of original: 4f12c70abb5dc32aa517ff98e77bc891014cd650a5fa6cfa480afe7451d83154

~~~~text
package my.baiti.complaints;

import java.util.List;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ComplaintRepository extends JpaRepository<Complaint, UUID> {
  List<Complaint> findByResidentId(UUID residentId);

  List<Complaint> findByUnitId(UUID unitId);

  List<Complaint> findByStatus(Complaint.Status status);
}

~~~~


## SOURCE: projects/baiti/backend/src/main/java/my/baiti/complaints/ComplaintUpdate.java

SHA256 of original: 021262010c01799b9d087ea21cfacafc919e7997777bdea2eb7e8f2be52f7c2f

~~~~text
package my.baiti.complaints;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import my.baiti.common.TenantAwareBaseEntity;
import my.baiti.people.User;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(name = "complaint_updates")
public class ComplaintUpdate extends TenantAwareBaseEntity {

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "complaint_id", nullable = false)
  private Complaint complaint;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "user_id", nullable = false)
  private User user;

  @Column(name = "message", nullable = false)
  private String message;

  @Enumerated(EnumType.STRING)
  @Column(name = "status", nullable = false)
  private Complaint.Status status;
}

~~~~


## SOURCE: projects/baiti/backend/src/main/java/my/baiti/config/DataSourceConfig.java

SHA256 of original: 65b8ca7e63ce7a0943d7ec9097828d291a68798265519b3c80111eeab94ab55a

~~~~text
package my.baiti.config;

import com.zaxxer.hikari.HikariDataSource;
import javax.sql.DataSource;
import org.springframework.boot.autoconfigure.jdbc.DataSourceProperties;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Primary;

/**
 * Dual-datasource wiring for the two-role database model (blueprint 03_ARCHITECTURE §6.2, ED-4).
 *
 * <h2>appDataSource (primary, {@code baiti_app})</h2>
 *
 * HikariCP runtime pool. {@code baiti_app} is a non-owner role with {@code NOBYPASSRLS} — this is
 * the only connection over which RLS policies bind. Built explicitly here so that P05 can wrap it
 * with {@code TenantAwareDataSource} (set/reset {@code app.current_tenant} on borrow/return, ED-5).
 *
 * <h2>Flyway datasource ({@code baiti_migrator})</h2>
 *
 * NOT a bean here — Spring Boot's Flyway auto-configuration creates a dedicated connection from
 * {@code spring.flyway.url/user/password} (set in the profile YAML). When {@code spring.flyway.url}
 * is present, Flyway ignores the primary DataSource and uses the migrator credentials directly.
 * {@code baiti_migrator} owns the schema, so RLS does not bind it (this is why the two roles must
 * never collapse — a single-owner app role would silently void tenant isolation).
 *
 * <p>Env contract: {@code .env.example} / {@code docs/blueprint/03_ARCHITECTURE.md §8}.
 */
@Configuration
public class DataSourceConfig {

  @Bean
  @Primary
  @ConfigurationProperties("spring.datasource.hikari")
  public DataSource appDataSource(DataSourceProperties dataSourceProperties) {
    // P05: wrap the returned HikariDataSource with TenantAwareDataSource so that
    // app.current_tenant is set on borrow and RESET on return (fail-closed, ED-5/ED-6).
    return dataSourceProperties.initializeDataSourceBuilder().type(HikariDataSource.class).build();
  }
}

~~~~


## SOURCE: projects/baiti/backend/src/main/java/my/baiti/config/JpaConfig.java

SHA256 of original: 7945f63a70154bea9dc7f64a230c5013aef7f6a6f6e8aaa223d353c6b11dfec4

~~~~text
package my.baiti.config;

import java.util.Optional;
import java.util.UUID;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.domain.AuditorAware;
import org.springframework.data.jpa.repository.config.EnableJpaAuditing;

@Configuration
@EnableJpaAuditing(auditorAwareRef = "auditorProvider")
public class JpaConfig {

  @Bean
  public AuditorAware<UUID> auditorProvider() {
    // Stub until P05 SecurityContext wiring
    return () -> Optional.empty();
  }
}

~~~~


## SOURCE: projects/baiti/backend/src/main/java/my/baiti/config/SecurityConfig.java

SHA256 of original: caf8aff3d31a7cdd1d6cd6bc3a7121d51c08f451a2435d7eab6d518064da05c4

~~~~text
package my.baiti.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;

/**
 * P02 security baseline: only {@code /actuator/health} is reachable anonymously; everything else
 * requires authentication (default form login). This exists solely so the skeleton's health check
 * is observable before auth exists.
 *
 * <p>P05 replaces this entirely with the JWT filter chain (stateless, RBAC via
 * {@code @PreAuthorize}, 401 entry point, CSRF handled per the cookie refresh design).
 */
@Configuration
public class SecurityConfig {

  @Bean
  public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
    http.authorizeHttpRequests(
        auth ->
            auth.requestMatchers("/actuator/health")
                .permitAll()
                .anyRequest()
                .authenticated() // P05 locks this down with real JWT authz
        );
    return http.build();
  }
}

~~~~


## SOURCE: projects/baiti/backend/src/main/java/my/baiti/config/StartupDiagnostics.java

SHA256 of original: 16140893e4e3f9078ca0707533014d1d4212ca3018279570009c8c5ab7e90c03

~~~~text
package my.baiti.config;

import javax.sql.DataSource;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Component;

/**
 * Emits one DEBUG line at startup proving the runtime pool connects as {@code baiti_app} (the
 * non-owner, NOBYPASSRLS role that RLS binds to). Supports the P02 DoD: "the log line proves the
 * runtime pool user is baiti_app". Also surfaces the tenant context setting, which is empty until
 * P05 wires {@code TenantAwareDataSource}.
 */
@Component
public class StartupDiagnostics implements ApplicationRunner {

  private static final Logger log = LoggerFactory.getLogger(StartupDiagnostics.class);

  private final JdbcTemplate jdbc;

  public StartupDiagnostics(DataSource appDataSource) {
    this.jdbc = new JdbcTemplate(appDataSource);
  }

  @Override
  public void run(ApplicationArguments args) {
    String currentUser = jdbc.queryForObject("SELECT current_user", String.class);
    String tenantContext =
        jdbc.queryForObject("SELECT current_setting('app.current_tenant', true)", String.class);
    log.debug(
        "BAiTI startup diagnostics — pool current_user={} (NOBYPASSRLS, RLS binds here);"
            + " app.current_tenant={} (empty until P05 TenantAwareDataSource)",
        currentUser,
        tenantContext == null ? "<unset>" : tenantContext);
  }
}

~~~~


## SOURCE: projects/baiti/backend/src/main/java/my/baiti/facilities/Facility.java

SHA256 of original: dbcf2a47b14ef9579a02a7a54291aa86f2d82346bd9484e55a1e5ce0a673a8de

~~~~text
package my.baiti.facilities;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import my.baiti.common.TenantAwareBaseEntity;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(
    name = "facilities",
    uniqueConstraints =
        @UniqueConstraint(
            name = "uq_facilities_tenant_name",
            columnNames = {"tenant_id", "name"}))
public class Facility extends TenantAwareBaseEntity {

  public enum Status {
    AVAILABLE,
    MAINTENANCE,
    CLOSED
  }

  @Column(name = "name", nullable = false)
  private String name;

  @Column(name = "location")
  private String location;

  @Column(name = "capacity")
  private Integer capacity;

  @Column(name = "rules")
  private String rules;

  @Enumerated(EnumType.STRING)
  @Column(name = "status", nullable = false)
  private Status status = Status.AVAILABLE;
}

~~~~


## SOURCE: projects/baiti/backend/src/main/java/my/baiti/facilities/FacilityBooking.java

SHA256 of original: da3533819016940b2bb9fd899d55687de219f2c9fd73e7940d156f03e94f3325

~~~~text
package my.baiti.facilities;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import java.time.LocalDate;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import my.baiti.common.TenantAwareBaseEntity;
import my.baiti.people.Resident;
import my.baiti.people.User;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(name = "facility_bookings")
public class FacilityBooking extends TenantAwareBaseEntity {

  public enum Status {
    PENDING,
    APPROVED,
    REJECTED,
    CANCELLED
  }

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "facility_id", nullable = false)
  private Facility facility;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "resident_id", nullable = false)
  private Resident resident;

  @Column(name = "booking_date", nullable = false)
  private LocalDate bookingDate;

  @Column(name = "time_slot", nullable = false)
  private String timeSlot;

  @Enumerated(EnumType.STRING)
  @Column(name = "status", nullable = false)
  private Status status = Status.PENDING;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "approved_by")
  private User approvedBy;
}

~~~~


## SOURCE: projects/baiti/backend/src/main/java/my/baiti/facilities/FacilityBookingRepository.java

SHA256 of original: c49c5f13ce3b5c420808291255029c07bd5aff687714fd22ba4fb8d36ace5b94

~~~~text
package my.baiti.facilities;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface FacilityBookingRepository extends JpaRepository<FacilityBooking, UUID> {
  List<FacilityBooking> findByFacilityIdAndBookingDate(UUID facilityId, LocalDate bookingDate);

  List<FacilityBooking> findByResidentId(UUID residentId);
}

~~~~


## SOURCE: projects/baiti/backend/src/main/java/my/baiti/facilities/FacilityRepository.java

SHA256 of original: a966170d117aac2778c85a7e9a5425cb991e3958a32ea1e64d06853f65cd255d

~~~~text
package my.baiti.facilities;

import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface FacilityRepository extends JpaRepository<Facility, UUID> {
  Optional<Facility> findByName(String name);
}

~~~~


## SOURCE: projects/baiti/backend/src/main/java/my/baiti/finance/Bill.java

SHA256 of original: ce8b7fe79eceaaf62dcd1df74040d477b88160169adac8b80bf9d49284f4f762

~~~~text
package my.baiti.finance;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import java.math.BigDecimal;
import java.time.LocalDate;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import my.baiti.common.TenantAwareBaseEntity;
import my.baiti.property.Unit;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(
    name = "bills",
    uniqueConstraints =
        @UniqueConstraint(
            name = "uq_bills_unit_month_type",
            columnNames = {"tenant_id", "unit_id", "billing_month", "bill_type"}))
public class Bill extends TenantAwareBaseEntity {

  public enum Status {
    UNPAID,
    PAID,
    OVERDUE,
    CANCELLED
  }

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "unit_id", nullable = false)
  private Unit unit;

  @Column(name = "billing_month", nullable = false)
  private LocalDate billingMonth;

  @Column(name = "bill_type", nullable = false)
  private String billType = "MAINTENANCE_FEE";

  @Column(name = "description")
  private String description;

  @Column(name = "amount", nullable = false, precision = 12, scale = 2)
  private BigDecimal amount;

  @Column(name = "currency", nullable = false, length = 3)
  private String currency = "MYR";

  @Enumerated(EnumType.STRING)
  @Column(name = "status", nullable = false)
  private Status status = Status.UNPAID;

  @Column(name = "due_date", nullable = false)
  private LocalDate dueDate;

  @Column(name = "cancelled_reason")
  private String cancelledReason;
}

~~~~


## SOURCE: projects/baiti/backend/src/main/java/my/baiti/finance/BillRepository.java

SHA256 of original: e7defbf230b1454cd9f37807372e129dfe0bc3778be3f0dbb848562c0422e9fa

~~~~text
package my.baiti.finance;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BillRepository extends JpaRepository<Bill, UUID> {
  Optional<Bill> findByUnitIdAndBillingMonthAndBillType(
      UUID unitId, LocalDate billingMonth, String billType);

  List<Bill> findByUnitId(UUID unitId);

  List<Bill> findByStatus(Bill.Status status);
}

~~~~


## SOURCE: projects/baiti/backend/src/main/java/my/baiti/finance/Payment.java

SHA256 of original: da003faf460a9c5136e54fc595c492b5c23813e78a0b1de8f2a5e8f73de69c5d

~~~~text
package my.baiti.finance;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import java.math.BigDecimal;
import java.time.Instant;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import my.baiti.common.TenantAwareBaseEntity;
import my.baiti.people.Resident;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(name = "payments")
public class Payment extends TenantAwareBaseEntity {

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "bill_id", nullable = false)
  private Bill bill;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "resident_id", nullable = false)
  private Resident resident;

  @Column(name = "amount_paid", nullable = false, precision = 12, scale = 2)
  private BigDecimal amountPaid;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "payment_method_id", nullable = false)
  private PaymentMethod paymentMethod;

  @Column(name = "receipt_no")
  private String receiptNo;

  @Column(name = "proof_file")
  private String proofFile;

  @Column(name = "paid_at", nullable = false)
  private Instant paidAt = Instant.now();
}

~~~~


## SOURCE: projects/baiti/backend/src/main/java/my/baiti/finance/PaymentMethod.java

SHA256 of original: 02092d4e64ffc83d91504f0d40264a4e6e660ad1f5260ae4c5c71ba958549f39

~~~~text
package my.baiti.finance;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import my.baiti.common.TenantAwareBaseEntity;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(
    name = "payment_methods",
    uniqueConstraints =
        @UniqueConstraint(
            name = "uq_payment_methods_tenant_name",
            columnNames = {"tenant_id", "name"}))
public class PaymentMethod extends TenantAwareBaseEntity {

  @Column(name = "name", nullable = false)
  private String name;

  @Column(name = "description")
  private String description;

  @Column(name = "is_active", nullable = false)
  private boolean isActive = true;
}

~~~~


## SOURCE: projects/baiti/backend/src/main/java/my/baiti/finance/PaymentMethodRepository.java

SHA256 of original: a1a79e9a906b485c09abee150bf9fdab7d11d4330adfefa86dd32944f366875b

~~~~text
package my.baiti.finance;

import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PaymentMethodRepository extends JpaRepository<PaymentMethod, UUID> {
  Optional<PaymentMethod> findByName(String name);

  List<PaymentMethod> findByIsActiveTrue();
}

~~~~


## SOURCE: projects/baiti/backend/src/main/java/my/baiti/finance/PaymentRepository.java

SHA256 of original: d155ec43f172f3795a7a0da99c75b0d3ea07244f29bf905d787c78cbf7997e19

~~~~text
package my.baiti.finance;

import java.util.List;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PaymentRepository extends JpaRepository<Payment, UUID> {
  List<Payment> findByBillId(UUID billId);

  List<Payment> findByResidentId(UUID residentId);
}

~~~~


## SOURCE: projects/baiti/backend/src/main/java/my/baiti/maintenance/MaintenanceRequest.java

SHA256 of original: a5602deae0a7e68ea86e590a8fd9bb375c3913800f78c3663b23f84f863c9835

~~~~text
package my.baiti.maintenance;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import my.baiti.common.TenantAwareBaseEntity;
import my.baiti.people.User;
import my.baiti.property.Unit;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(name = "maintenance_requests")
public class MaintenanceRequest extends TenantAwareBaseEntity {

  public enum Priority {
    LOW,
    MEDIUM,
    HIGH,
    URGENT
  }

  public enum Status {
    PENDING,
    APPROVED,
    IN_PROGRESS,
    COMPLETED,
    REJECTED
  }

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "unit_id", nullable = false)
  private Unit unit;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "requested_by", nullable = false)
  private User requestedBy;

  @Column(name = "description", nullable = false)
  private String description;

  @Enumerated(EnumType.STRING)
  @Column(name = "priority", nullable = false)
  private Priority priority = Priority.MEDIUM;

  @Enumerated(EnumType.STRING)
  @Column(name = "status", nullable = false)
  private Status status = Status.PENDING;
}

~~~~


## SOURCE: projects/baiti/backend/src/main/java/my/baiti/maintenance/MaintenanceRequestRepository.java

SHA256 of original: a004d4f9a3cad318833477768bedd416777c612af05f1ceb5d41aa75c8a8d3b4

~~~~text
package my.baiti.maintenance;

import java.util.List;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MaintenanceRequestRepository extends JpaRepository<MaintenanceRequest, UUID> {
  List<MaintenanceRequest> findByUnitId(UUID unitId);

  List<MaintenanceRequest> findByStatus(MaintenanceRequest.Status status);
}

~~~~


## SOURCE: projects/baiti/backend/src/main/java/my/baiti/people/FamilyMember.java

SHA256 of original: d2a8e4fd61f7e88393187a4c9c90408ff8a46ebcafa38debf037e93cc942aeb1

~~~~text
package my.baiti.people;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import my.baiti.common.TenantAwareBaseEntity;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(name = "family_members")
public class FamilyMember extends TenantAwareBaseEntity {

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "resident_id", nullable = false)
  private Resident resident;

  @Column(name = "name", nullable = false)
  private String name;

  @Column(name = "relationship")
  private String relationship;

  @Column(name = "age")
  private Short age;

  @Column(name = "contact_no")
  private String contactNo;
}

~~~~


## SOURCE: projects/baiti/backend/src/main/java/my/baiti/people/FamilyMemberRepository.java

SHA256 of original: 5f155afcc63c815c87cbae484cf30935cddd8955428158ed89e6062fa8d64262

~~~~text
package my.baiti.people;

import java.util.List;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface FamilyMemberRepository extends JpaRepository<FamilyMember, UUID> {
  List<FamilyMember> findByResidentId(UUID residentId);
}

~~~~


## SOURCE: projects/baiti/backend/src/main/java/my/baiti/people/Permission.java

SHA256 of original: df0552ce2847ed9e7a82ea7d6128762060c415ecf0c565953ddda3f4c5b606dd

~~~~text
package my.baiti.people;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import my.baiti.common.TenantAwareBaseEntity;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(
    name = "permissions",
    uniqueConstraints =
        @UniqueConstraint(
            name = "uq_permissions_tenant_code",
            columnNames = {"tenant_id", "code"}))
public class Permission extends TenantAwareBaseEntity {

  @Column(name = "code", nullable = false)
  private String code;

  @Column(name = "module", nullable = false)
  private String module;

  @Column(name = "description")
  private String description;
}

~~~~


## SOURCE: projects/baiti/backend/src/main/java/my/baiti/people/PermissionRepository.java

SHA256 of original: 079dfa384e92050cf48ec0d79ade0c30df6b6c7aacf00065d4e2292fefd7cad9

~~~~text
package my.baiti.people;

import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PermissionRepository extends JpaRepository<Permission, UUID> {
  Optional<Permission> findByCode(String code);

  List<Permission> findByModule(String module);
}

~~~~


## SOURCE: projects/baiti/backend/src/main/java/my/baiti/people/Resident.java

SHA256 of original: 942488100b3dd7fa037098a04222b40387caedfd0df031b44a75a2bed05ad4f0

~~~~text
package my.baiti.people;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import my.baiti.common.TenantAwareBaseEntity;
import my.baiti.property.Unit;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(name = "residents")
public class Resident extends TenantAwareBaseEntity {

  public enum ResidentType {
    OWNER,
    TENANT
  }

  public enum Status {
    ACTIVE,
    MOVED_OUT
  }

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "user_id")
  private User user;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "unit_id", nullable = false)
  private Unit unit;

  @Column(name = "name", nullable = false)
  private String name;

  @Column(name = "phone")
  private String phone;

  @Column(name = "email", columnDefinition = "citext")
  private String email;

  @Enumerated(EnumType.STRING)
  @Column(name = "resident_type", nullable = false)
  private ResidentType residentType;

  @Enumerated(EnumType.STRING)
  @Column(name = "status", nullable = false)
  private Status status = Status.ACTIVE;
}

~~~~


## SOURCE: projects/baiti/backend/src/main/java/my/baiti/people/ResidentRepository.java

SHA256 of original: 1217ffdac4e00c965d51ba5de9deb0883f6a56aad438f3b7f6571db84aeb18f7

~~~~text
package my.baiti.people;

import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ResidentRepository extends JpaRepository<Resident, UUID> {
  List<Resident> findByUnitId(UUID unitId);

  Optional<Resident> findByUserIdAndStatus(UUID userId, Resident.Status status);
}

~~~~


## SOURCE: projects/baiti/backend/src/main/java/my/baiti/people/Role.java

SHA256 of original: 925722652d21a8f75dc0b73771412b1637a5cc35e50d46fffd9763eca4a1b103

~~~~text
package my.baiti.people;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.JoinTable;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import java.util.HashSet;
import java.util.Set;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import my.baiti.common.TenantAwareBaseEntity;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(
    name = "roles",
    uniqueConstraints =
        @UniqueConstraint(
            name = "uq_roles_tenant_name",
            columnNames = {"tenant_id", "name"}))
public class Role extends TenantAwareBaseEntity {

  @Column(name = "name", nullable = false)
  private String name;

  @Column(name = "description")
  private String description;

  @Column(name = "is_system", nullable = false)
  private boolean isSystem = false;

  @ManyToMany
  @JoinTable(
      name = "roles_permissions",
      joinColumns = @JoinColumn(name = "role_id"),
      inverseJoinColumns = @JoinColumn(name = "permission_id"))
  private Set<Permission> permissions = new HashSet<>();
}

~~~~


## SOURCE: projects/baiti/backend/src/main/java/my/baiti/people/RoleRepository.java

SHA256 of original: 73f8203941eda899db674b5a0c5f4ca91f549c12983e99d7f2d38c907ec96462

~~~~text
package my.baiti.people;

import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RoleRepository extends JpaRepository<Role, UUID> {
  Optional<Role> findByName(String name);

  boolean existsByName(String name);
}

~~~~


## SOURCE: projects/baiti/backend/src/main/java/my/baiti/people/User.java

SHA256 of original: a0c4d35e9e81c181e1b7bb55346e7ebdfbd73f66180793da88d758ce6c03de83

~~~~text
package my.baiti.people;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import java.time.Instant;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import my.baiti.common.TenantAwareBaseEntity;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(
    name = "users",
    uniqueConstraints =
        @UniqueConstraint(
            name = "uq_users_tenant_email",
            columnNames = {"tenant_id", "email"}))
public class User extends TenantAwareBaseEntity {

  public enum Status {
    ACTIVE,
    INACTIVE
  }

  @Column(name = "name", nullable = false)
  private String name;

  @Column(name = "email", nullable = false, columnDefinition = "citext")
  private String email;

  @Column(name = "password_hash", nullable = false)
  private String passwordHash;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "role_id", nullable = false)
  private Role role;

  @Enumerated(EnumType.STRING)
  @Column(name = "status", nullable = false)
  private Status status = Status.ACTIVE;

  @Column(name = "must_change_password", nullable = false)
  private boolean mustChangePassword = false;

  @Column(name = "last_login_at")
  private Instant lastLoginAt;
}

~~~~


## SOURCE: projects/baiti/backend/src/main/java/my/baiti/people/UserRepository.java

SHA256 of original: e6d1bda8527181a8294aaa63468015a99623816d4727c9f443f275e1e91902e5

~~~~text
package my.baiti.people;

import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<User, UUID> {
  Optional<User> findByEmail(String email);

  boolean existsByEmail(String email);
}

~~~~


## SOURCE: projects/baiti/backend/src/main/java/my/baiti/property/Block.java

SHA256 of original: 05bdbcc39648508443d71350675c7ce6cb2fc333d5cf80967f7220abfeb50f9f

~~~~text
package my.baiti.property;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import my.baiti.common.TenantAwareBaseEntity;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(
    name = "blocks",
    uniqueConstraints =
        @UniqueConstraint(
            name = "uq_blocks_tenant_name",
            columnNames = {"tenant_id", "name"}))
public class Block extends TenantAwareBaseEntity {

  @Column(name = "name", nullable = false)
  private String name;

  @Column(name = "description")
  private String description;
}

~~~~


## SOURCE: projects/baiti/backend/src/main/java/my/baiti/property/BlockRepository.java

SHA256 of original: 7ba6a4d36036bcb9f8f60c3b36c8318ec0dda62942f977a27597a4d1f502943c

~~~~text
package my.baiti.property;

import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BlockRepository extends JpaRepository<Block, UUID> {
  Optional<Block> findByName(String name);
}

~~~~


## SOURCE: projects/baiti/backend/src/main/java/my/baiti/property/Unit.java

SHA256 of original: 521b3c0b0c8fd34246aa1d6dcdbc59bceb6e6ed5637a230185eb3b289569f86f

~~~~text
package my.baiti.property;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import my.baiti.common.TenantAwareBaseEntity;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(
    name = "units",
    uniqueConstraints =
        @UniqueConstraint(
            name = "uq_units_tenant_block_unit",
            columnNames = {"tenant_id", "block_id", "unit_no"}))
public class Unit extends TenantAwareBaseEntity {

  public enum Status {
    OCCUPIED,
    VACANT
  }

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "block_id", nullable = false)
  private Block block;

  @Column(name = "unit_no", nullable = false)
  private String unitNo;

  @Column(name = "type")
  private String type;

  @Column(name = "floor_no")
  private String floorNo;

  @Enumerated(EnumType.STRING)
  @Column(name = "status", nullable = false)
  private Status status = Status.VACANT;
}

~~~~


## SOURCE: projects/baiti/backend/src/main/java/my/baiti/property/UnitRepository.java

SHA256 of original: 00846fc3e8e01b3e54f2233d50e45f8b5ae0acbce543785132917b4b90e0624e

~~~~text
package my.baiti.property;

import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UnitRepository extends JpaRepository<Unit, UUID> {
  Optional<Unit> findByBlockIdAndUnitNo(UUID blockId, String unitNo);

  List<Unit> findByBlockId(UUID blockId);

  List<Unit> findByStatus(Unit.Status status);
}

~~~~


## SOURCE: projects/baiti/backend/src/main/java/my/baiti/security/RefreshToken.java

SHA256 of original: 17c3ff214cbdea52033e5f9e315c150f56dc237ab2ea79ea56d08b7a3423122a

~~~~text
package my.baiti.security;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import java.time.Instant;
import java.util.UUID;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import my.baiti.common.TenantAwareBaseEntity;
import my.baiti.people.User;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(name = "refresh_tokens")
public class RefreshToken extends TenantAwareBaseEntity {

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "user_id", nullable = false)
  private User user;

  @Column(name = "token_hash", nullable = false, unique = true)
  private String tokenHash;

  @Column(name = "family_id", nullable = false)
  private UUID familyId;

  @Column(name = "expires_at", nullable = false)
  private Instant expiresAt;

  @Column(name = "rotated_at")
  private Instant rotatedAt;

  @Column(name = "revoked_at")
  private Instant revokedAt;
}

~~~~


## SOURCE: projects/baiti/backend/src/main/java/my/baiti/security/RefreshTokenRepository.java

SHA256 of original: 690774ab35dfbb47008418f8b721c10a9eac47fdc56bb137f463471e1955baaa

~~~~text
package my.baiti.security;

import java.time.Instant;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RefreshTokenRepository extends JpaRepository<RefreshToken, UUID> {
  Optional<RefreshToken> findByTokenHash(String tokenHash);

  void deleteByExpiresAtBefore(Instant expiryThreshold);
}

~~~~


## SOURCE: projects/baiti/backend/src/main/java/my/baiti/security/SuperAdmin.java

SHA256 of original: 8e4fae15968de970995b856ab0d852338a3421d92a09119f3e8777a38d6477b3

~~~~text
package my.baiti.security;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EntityListeners;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.Instant;
import java.util.UUID;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.springframework.data.annotation.CreatedBy;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedBy;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(name = "super_admins")
@EntityListeners(AuditingEntityListener.class)
public class SuperAdmin {

  public enum Status {
    ACTIVE,
    SUSPENDED
  }

  @Id
  @GeneratedValue(strategy = GenerationType.UUID)
  @Column(name = "id", updatable = false, nullable = false)
  private UUID id;

  @Column(name = "email", nullable = false, unique = true, columnDefinition = "citext")
  private String email;

  @Column(name = "name", nullable = false)
  private String name;

  @Column(name = "password_hash", nullable = false)
  private String passwordHash;

  @Enumerated(EnumType.STRING)
  @Column(name = "status", nullable = false)
  private Status status = Status.ACTIVE;

  @Column(name = "last_login_at")
  private Instant lastLoginAt;

  @CreatedDate
  @Column(name = "created_at", nullable = false, updatable = false)
  private Instant createdAt;

  @LastModifiedDate
  @Column(name = "updated_at", nullable = false)
  private Instant updatedAt;

  @CreatedBy
  @Column(name = "created_by", updatable = false)
  private UUID createdBy;

  @LastModifiedBy
  @Column(name = "updated_by")
  private UUID updatedBy;
}

~~~~


## SOURCE: projects/baiti/backend/src/main/java/my/baiti/security/SuperAdminRepository.java

SHA256 of original: 5aa6ed82a510351008a462be852144e4f4f6418c267a946ecd324616a31fef63

~~~~text
package my.baiti.security;

import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SuperAdminRepository extends JpaRepository<SuperAdmin, UUID> {
  Optional<SuperAdmin> findByEmail(String email);
}

~~~~


## SOURCE: projects/baiti/backend/src/main/java/my/baiti/system/ActivityLog.java

SHA256 of original: 974897afd3953cd910249cdc5eb1ead9d8e8b37a198d54d2a511470609163806

~~~~text
package my.baiti.system;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import java.util.UUID;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import my.baiti.common.TenantAwareBaseEntity;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(name = "activity_logs")
public class ActivityLog extends TenantAwareBaseEntity {

  @Column(name = "user_id")
  private UUID userId;

  @Column(name = "action", nullable = false)
  private String action;

  @JdbcTypeCode(SqlTypes.JSON)
  @Column(name = "detail", columnDefinition = "jsonb")
  private String detail;

  @Column(name = "ip_address")
  private String ipAddress;
}

~~~~


## SOURCE: projects/baiti/backend/src/main/java/my/baiti/system/ActivityLogRepository.java

SHA256 of original: 561f939bdc066cba26a332fed20653979bbf9771229d71cf8d5968ea6aacb746

~~~~text
package my.baiti.system;

import java.util.List;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ActivityLogRepository extends JpaRepository<ActivityLog, UUID> {
  List<ActivityLog> findByUserId(UUID userId);

  List<ActivityLog> findByAction(String action);
}

~~~~


## SOURCE: projects/baiti/backend/src/main/java/my/baiti/system/Notification.java

SHA256 of original: b3f18b737e35728f9045b771a6e0be0e7506b3e3672c8033f69e44a22f4ae047

~~~~text
package my.baiti.system;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import my.baiti.common.TenantAwareBaseEntity;
import my.baiti.people.User;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(name = "notifications")
public class Notification extends TenantAwareBaseEntity {

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "user_id", nullable = false)
  private User user;

  @Column(name = "title", nullable = false)
  private String title;

  @Column(name = "message", nullable = false)
  private String message;

  @Column(name = "is_read", nullable = false)
  private boolean isRead = false;
}

~~~~


## SOURCE: projects/baiti/backend/src/main/java/my/baiti/system/NotificationRepository.java

SHA256 of original: 9942be712cf1e5627c889433e9cfda76cfc19f08ee0a75d25723f0f2cec9dd23

~~~~text
package my.baiti.system;

import java.util.List;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface NotificationRepository extends JpaRepository<Notification, UUID> {
  List<Notification> findByUserIdAndIsReadFalse(UUID userId);

  List<Notification> findByUserId(UUID userId);
}

~~~~


## SOURCE: projects/baiti/backend/src/main/java/my/baiti/tenancy/Tenant.java

SHA256 of original: 11c9bba8a2423a1dbe63855951e873b782db0138cc906bcab80bfa1383d0f6ee

~~~~text
package my.baiti.tenancy;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EntityListeners;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.Instant;
import java.util.UUID;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.springframework.data.annotation.CreatedBy;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedBy;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(name = "tenants")
@EntityListeners(AuditingEntityListener.class)
public class Tenant {

  public enum Status {
    ACTIVE,
    SUSPENDED
  }

  @Id
  @GeneratedValue(strategy = GenerationType.UUID)
  @Column(name = "id", updatable = false, nullable = false)
  private UUID id;

  @Column(name = "slug", nullable = false, unique = true, columnDefinition = "citext")
  private String slug;

  @Column(name = "name", nullable = false)
  private String name;

  @Enumerated(EnumType.STRING)
  @Column(name = "status", nullable = false)
  private Status status = Status.ACTIVE;

  @CreatedDate
  @Column(name = "created_at", nullable = false, updatable = false)
  private Instant createdAt;

  @LastModifiedDate
  @Column(name = "updated_at", nullable = false)
  private Instant updatedAt;

  @CreatedBy
  @Column(name = "created_by", updatable = false)
  private UUID createdBy;

  @LastModifiedBy
  @Column(name = "updated_by")
  private UUID updatedBy;
}

~~~~


## SOURCE: projects/baiti/backend/src/main/java/my/baiti/tenancy/TenantRepository.java

SHA256 of original: 1460ee3f18ced15535f3dd06a08c82c285d9e52f5068ae5b261d0501067e6c0d

~~~~text
package my.baiti.tenancy;

import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TenantRepository extends JpaRepository<Tenant, UUID> {
  Optional<Tenant> findBySlug(String slug);

  boolean existsBySlug(String slug);
}

~~~~


## SOURCE: projects/baiti/backend/src/main/java/my/baiti/visitors/Visitor.java

SHA256 of original: 2e55d0d1f00c095a51c43d801cdf673b8913c97c9e5a7e06c2cd62bc04307ab3

~~~~text
package my.baiti.visitors;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import java.time.Instant;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import my.baiti.common.TenantAwareBaseEntity;
import my.baiti.people.Resident;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(name = "visitors")
public class Visitor extends TenantAwareBaseEntity {

  public enum Status {
    CHECKED_IN,
    CHECKED_OUT
  }

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "resident_id", nullable = false)
  private Resident resident;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "pre_registration_id")
  private VisitorPreRegistration preRegistration;

  @Column(name = "name", nullable = false)
  private String name;

  @Column(name = "vehicle_no")
  private String vehicleNo;

  @Column(name = "visit_reason")
  private String visitReason;

  @Column(name = "entry_time")
  private Instant entryTime;

  @Column(name = "exit_time")
  private Instant exitTime;

  @Enumerated(EnumType.STRING)
  @Column(name = "status", nullable = false)
  private Status status = Status.CHECKED_IN;
}

~~~~


## SOURCE: projects/baiti/backend/src/main/java/my/baiti/visitors/VisitorPreRegistration.java

SHA256 of original: 3e56af5db98a504dd86bc499cfd2a9652d6ce210f20d589a8d7a5ef1d834c6bb

~~~~text
package my.baiti.visitors;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import java.time.LocalDate;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import my.baiti.common.TenantAwareBaseEntity;
import my.baiti.people.Resident;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(
    name = "visitor_pre_registrations",
    uniqueConstraints =
        @UniqueConstraint(
            name = "uq_visitor_pre_reg_approval_code",
            columnNames = {"tenant_id", "approval_code"}))
public class VisitorPreRegistration extends TenantAwareBaseEntity {

  public enum Status {
    PENDING,
    USED,
    EXPIRED,
    CANCELLED
  }

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "resident_id", nullable = false)
  private Resident resident;

  @Column(name = "visitor_name", nullable = false)
  private String visitorName;

  @Column(name = "visit_date", nullable = false)
  private LocalDate visitDate;

  @Column(name = "approval_code", nullable = false)
  private String approvalCode;

  @Enumerated(EnumType.STRING)
  @Column(name = "status", nullable = false)
  private Status status = Status.PENDING;
}

~~~~


## SOURCE: projects/baiti/backend/src/main/java/my/baiti/visitors/VisitorPreRegistrationRepository.java

SHA256 of original: 7dce6dfa64ffbbc1fd63cdded99d80bd25d91123c639c73e20fed1731b211d60

~~~~text
package my.baiti.visitors;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface VisitorPreRegistrationRepository
    extends JpaRepository<VisitorPreRegistration, UUID> {
  Optional<VisitorPreRegistration> findByApprovalCode(String approvalCode);

  List<VisitorPreRegistration> findByResidentId(UUID residentId);

  List<VisitorPreRegistration> findByVisitDate(LocalDate visitDate);
}

~~~~


## SOURCE: projects/baiti/backend/src/main/java/my/baiti/visitors/VisitorRepository.java

SHA256 of original: 0cf0377790dd30c7c382ac77b374c6dd9ea92d23bb5eb90f50f8be60b784eaf4

~~~~text
package my.baiti.visitors;

import java.util.List;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface VisitorRepository extends JpaRepository<Visitor, UUID> {
  List<Visitor> findByResidentId(UUID residentId);

  List<Visitor> findByStatus(Visitor.Status status);
}

~~~~


## SOURCE: projects/baiti/backend/src/main/resources/application-dev.yml

SHA256 of original: ac419c76ff8f131e7224b651750ff93ed36d42c743d07a0f0388200c6ced768d

~~~~text
# Dev profile: loads .env if present (optional), otherwise uses dev defaults matching .env.example.
# These dev placeholders are NOT production secrets. Prod (application-prod.yml) has no defaults.
spring:
  config:
    import: "optional:file:.env[.properties]"
  datasource:
    url: ${DB_URL:jdbc:postgresql://localhost:5432/baiti}
    username: ${DB_APP_USER:baiti_app}
    password: ${DB_APP_PASSWORD:change-me-app}
    driver-class-name: org.postgresql.Driver
    hikari:
      pool-name: baiti-app-pool
      maximum-pool-size: 10
      minimum-idle: 2
      connection-timeout: 20000
  flyway:
    url: ${DB_URL:jdbc:postgresql://localhost:5432/baiti}
    user: ${DB_MIGRATOR_USER:baiti_migrator}
    password: ${DB_MIGRATOR_PASSWORD:change-me-migrator}
  jpa:
    show-sql: true

logging:
  level:
    org.hibernate.SQL: DEBUG
    com.zaxxer.hikari: DEBUG

~~~~


## SOURCE: projects/baiti/backend/src/main/resources/application-prod.yml

SHA256 of original: e33140505e13db206fb7a4fdf0eeb616d6371bbb66d102a0ef8140870ca23f38

~~~~text
# Prod profile: NO secret defaults. A missing env var must cause startup failure (by design).
# Provide all DB_APP_*, DB_MIGRATOR_*, JWT_* and runtime vars via the platform secret store (P18).
spring:
  datasource:
    url: ${DB_URL}
    username: ${DB_APP_USER}
    password: ${DB_APP_PASSWORD}
    driver-class-name: org.postgresql.Driver
    hikari:
      pool-name: baiti-app-pool
      maximum-pool-size: ${DB_POOL_MAX:20}
      minimum-idle: ${DB_POOL_MIN:5}
      connection-timeout: 20000
      leak-detection-threshold: 30000
  flyway:
    url: ${DB_URL}
    user: ${DB_MIGRATOR_USER}
    password: ${DB_MIGRATOR_PASSWORD}
  jpa:
    show-sql: false

management:
  endpoint:
    health:
      show-details: never

logging:
  level:
    my.baiti: INFO
    org.hibernate.SQL: WARN
    com.zaxxer.hikari: INFO

~~~~


## SOURCE: projects/baiti/backend/src/main/resources/application-test.yml

SHA256 of original: 5db3d0c5c1baf3c804852b8b723f6f01d140de28605b23be21a2881728de9a4f

~~~~text
# Test profile: connection properties are supplied per-test via @DynamicPropertySource
# (singleton PostgreSQL16 Testcontainer — see HealthIT). Only structural config lives here.
spring:
  datasource:
    driver-class-name: org.postgresql.Driver
    hikari:
      pool-name: baiti-test-pool
      maximum-pool-size: 5
  jpa:
    show-sql: false

logging:
  level:
    org.hibernate.SQL: WARN
    com.zaxxer.hikari: WARN

~~~~


## SOURCE: projects/baiti/backend/src/main/resources/application.yml

SHA256 of original: eea140588859214e80e2dee085e52142d0f04e1802413a77a16cdb6ab137bf44

~~~~text
spring:
  application:
    name: baiti-backend
  main:
    banner-mode: console
  jpa:
    hibernate:
      ddl-auto: validate
    open-in-view: false
    properties:
      hibernate:
        jdbc:
          time_zone: UTC
        format_sql: false
  flyway:
    enabled: true
    locations: classpath:db/migration
    # No migrations exist until P03. Keep the empty location from failing boot, then remove this
    # relaxation in P03 (docs/blueprint/08_ai_packets/PACKET_03).
    fail-on-missing-locations: false

server:
  port: 8080

management:
  endpoints:
    web:
      exposure:
        include: health,info
  endpoint:
    health:
      show-details: always
      probes:
        enabled: true
  info:
    env:
      enabled: false

info:
  app:
    name: BAiTI Backend
    packet: P02

logging:
  level:
    my.baiti: DEBUG

~~~~


## SOURCE: projects/baiti/backend/src/main/resources/db/migration/V1__baseline_extensions_and_grants.sql

SHA256 of original: 5242b593a52d07485a8b376ec7b11580dc4aaa547ffa52b21b87738280e21e86

~~~~text
-- 04_DATABASE_DESIGN.md §6 - V1
CREATE EXTENSION IF NOT EXISTS citext;

-- Default privileges for baiti_app (app runtime role) on future tables created by baiti_migrator
ALTER DEFAULT PRIVILEGES FOR ROLE baiti_migrator IN SCHEMA public GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO baiti_app;
ALTER DEFAULT PRIVILEGES FOR ROLE baiti_migrator IN SCHEMA public GRANT USAGE, SELECT ON SEQUENCES TO baiti_app;

~~~~


## SOURCE: projects/baiti/backend/src/main/resources/db/migration/V10__units.sql

SHA256 of original: 98a48b3fe1c13a92215bfe0f633071868f50777877492b3735f2fcb079bd2a16

~~~~text
-- 04_DATABASE_DESIGN.md §4.3 - V10
CREATE TABLE units (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
    block_id UUID NOT NULL REFERENCES blocks(id) ON DELETE RESTRICT,
    unit_no TEXT NOT NULL,
    type TEXT NULL,
    floor_no TEXT NULL,
    status TEXT NOT NULL DEFAULT 'VACANT' CHECK (status IN ('OCCUPIED', 'VACANT')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_by UUID NULL,
    updated_by UUID NULL,
    CONSTRAINT uq_units_tenant_block_unit UNIQUE (tenant_id, block_id, unit_no)
);

CREATE INDEX idx_units_tenant_id ON units(tenant_id);
CREATE INDEX idx_units_block_id ON units(block_id);

~~~~


## SOURCE: projects/baiti/backend/src/main/resources/db/migration/V11__residents.sql

SHA256 of original: 753f366f547b36b1f1ec72387af9bc5bdf46b8cfff9c73bf481cb7ff32b1fa40

~~~~text
-- 04_DATABASE_DESIGN.md §4.4 - V11
CREATE TABLE residents (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
    user_id UUID NULL REFERENCES users(id) ON DELETE RESTRICT,
    unit_id UUID NOT NULL REFERENCES units(id) ON DELETE RESTRICT,
    name TEXT NOT NULL,
    phone TEXT NULL,
    email CITEXT NULL,
    resident_type TEXT NOT NULL CHECK (resident_type IN ('OWNER', 'TENANT')),
    status TEXT NOT NULL DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE', 'MOVED_OUT')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_by UUID NULL,
    updated_by UUID NULL
);

CREATE INDEX idx_residents_tenant_id ON residents(tenant_id);
CREATE INDEX idx_residents_unit_id ON residents(unit_id);
CREATE INDEX idx_residents_user_id ON residents(user_id);
CREATE UNIQUE INDEX uq_residents_active_portal_account ON residents(tenant_id, user_id) WHERE user_id IS NOT NULL AND status = 'ACTIVE';

~~~~


## SOURCE: projects/baiti/backend/src/main/resources/db/migration/V12__family_members.sql

SHA256 of original: 02c5f67b6cf1a1040cb95d3815ccbb417d919c8b8c0ddf373ff7a4c096b163b2

~~~~text
-- 04_DATABASE_DESIGN.md §4.4 - V12
CREATE TABLE family_members (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
    resident_id UUID NOT NULL REFERENCES residents(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    relationship TEXT NULL,
    age SMALLINT NULL CHECK (age BETWEEN 0 AND 150),
    contact_no TEXT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_by UUID NULL,
    updated_by UUID NULL
);

CREATE INDEX idx_family_members_tenant_id ON family_members(tenant_id);
CREATE INDEX idx_family_members_resident_id ON family_members(resident_id);

~~~~


## SOURCE: projects/baiti/backend/src/main/resources/db/migration/V13__payment_methods.sql

SHA256 of original: 402f0bb364ff1585bca7afc12f76752b287ee02d7d720e763868b824fa5ecf39

~~~~text
-- 04_DATABASE_DESIGN.md §4.5 - V13
CREATE TABLE payment_methods (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
    name TEXT NOT NULL,
    description TEXT NULL,
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_by UUID NULL,
    updated_by UUID NULL,
    CONSTRAINT uq_payment_methods_tenant_name UNIQUE (tenant_id, name)
);

CREATE INDEX idx_payment_methods_tenant_id ON payment_methods(tenant_id);

~~~~


## SOURCE: projects/baiti/backend/src/main/resources/db/migration/V14__bills.sql

SHA256 of original: 50cccfbd0a1f7414afccb87401888e6544b5a4dcbd1a34da334a912fb75d5137

~~~~text
-- 04_DATABASE_DESIGN.md §4.5 - V14
CREATE TABLE bills (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
    unit_id UUID NOT NULL REFERENCES units(id) ON DELETE RESTRICT,
    billing_month DATE NOT NULL CHECK (date_trunc('month', billing_month) = billing_month),
    bill_type TEXT NOT NULL DEFAULT 'MAINTENANCE_FEE',
    description TEXT NULL,
    amount NUMERIC(12,2) NOT NULL CHECK (amount > 0),
    currency CHAR(3) NOT NULL DEFAULT 'MYR',
    status TEXT NOT NULL DEFAULT 'UNPAID' CHECK (status IN ('UNPAID', 'PAID', 'OVERDUE', 'CANCELLED')),
    due_date DATE NOT NULL,
    cancelled_reason TEXT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_by UUID NULL,
    updated_by UUID NULL,
    CONSTRAINT uq_bills_unit_month_type UNIQUE (tenant_id, unit_id, billing_month, bill_type)
);

CREATE INDEX idx_bills_tenant_id ON bills(tenant_id);
CREATE INDEX idx_bills_unit_id ON bills(unit_id);
CREATE INDEX idx_bills_tenant_status ON bills(tenant_id, status);
CREATE INDEX idx_bills_tenant_unpaid_due ON bills(tenant_id, due_date) WHERE status = 'UNPAID';

~~~~


## SOURCE: projects/baiti/backend/src/main/resources/db/migration/V15__payments.sql

SHA256 of original: e59e83bafa7e7116e87960857a49e59fe7298baee718d62250cf1e42e9bc7beb

~~~~text
-- 04_DATABASE_DESIGN.md §4.5 - V15
CREATE TABLE payments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
    bill_id UUID NOT NULL REFERENCES bills(id) ON DELETE RESTRICT,
    resident_id UUID NOT NULL REFERENCES residents(id) ON DELETE RESTRICT,
    amount_paid NUMERIC(12,2) NOT NULL CHECK (amount_paid > 0),
    payment_method_id UUID NOT NULL REFERENCES payment_methods(id) ON DELETE RESTRICT,
    receipt_no TEXT NULL,
    proof_file TEXT NULL,
    paid_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_by UUID NULL,
    updated_by UUID NULL
);

CREATE INDEX idx_payments_tenant_id ON payments(tenant_id);
CREATE INDEX idx_payments_bill_id ON payments(bill_id);
CREATE INDEX idx_payments_resident_id ON payments(resident_id);
CREATE INDEX idx_payments_payment_method_id ON payments(payment_method_id);

~~~~


## SOURCE: projects/baiti/backend/src/main/resources/db/migration/V16__complaint_categories.sql

SHA256 of original: 3e1a5910b820ba8bd5e2fa28027fcc39f09836303402cddbe219f0fc7bc1c3e9

~~~~text
-- 04_DATABASE_DESIGN.md §4.6 - V16
CREATE TABLE complaint_categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
    name TEXT NOT NULL,
    description TEXT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_by UUID NULL,
    updated_by UUID NULL,
    CONSTRAINT uq_complaint_categories_tenant_name UNIQUE (tenant_id, name)
);

CREATE INDEX idx_complaint_categories_tenant_id ON complaint_categories(tenant_id);

~~~~


## SOURCE: projects/baiti/backend/src/main/resources/db/migration/V17__complaints.sql

SHA256 of original: 53b7b1f905b6356d67f3208aa34aa7156af74b5d28338be6dc4e99e394ffdd03

~~~~text
-- 04_DATABASE_DESIGN.md §4.6 - V17
CREATE TABLE complaints (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
    resident_id UUID NOT NULL REFERENCES residents(id) ON DELETE RESTRICT,
    unit_id UUID NOT NULL REFERENCES units(id) ON DELETE RESTRICT,
    category_id UUID NOT NULL REFERENCES complaint_categories(id) ON DELETE RESTRICT,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'OPEN' CHECK (status IN ('OPEN', 'IN_PROGRESS', 'RESOLVED', 'CLOSED', 'REJECTED')),
    submitted_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_by UUID NULL,
    updated_by UUID NULL
);

CREATE INDEX idx_complaints_tenant_id ON complaints(tenant_id);
CREATE INDEX idx_complaints_resident_id ON complaints(resident_id);
CREATE INDEX idx_complaints_category_id ON complaints(category_id);
CREATE INDEX idx_complaints_tenant_status ON complaints(tenant_id, status);

~~~~


## SOURCE: projects/baiti/backend/src/main/resources/db/migration/V18__complaint_updates.sql

SHA256 of original: 753ed2f8116550363489f8a901c7ae26713e3556e788b89daa909c535e1f3d6e

~~~~text
-- 04_DATABASE_DESIGN.md §4.6 - V18
CREATE TABLE complaint_updates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
    complaint_id UUID NOT NULL REFERENCES complaints(id) ON DELETE RESTRICT,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
    message TEXT NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('OPEN', 'IN_PROGRESS', 'RESOLVED', 'CLOSED', 'REJECTED')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_by UUID NULL,
    updated_by UUID NULL
);

CREATE INDEX idx_complaint_updates_tenant_id ON complaint_updates(tenant_id);
CREATE INDEX idx_complaint_updates_complaint_id ON complaint_updates(complaint_id);
CREATE INDEX idx_complaint_updates_user_id ON complaint_updates(user_id);

~~~~


## SOURCE: projects/baiti/backend/src/main/resources/db/migration/V19__maintenance_requests.sql

SHA256 of original: 23bf1c10c62e737bb370e69f725a130c47f2d47f1218dfa251be278d45565e38

~~~~text
-- 04_DATABASE_DESIGN.md §4.6 - V19
CREATE TABLE maintenance_requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
    unit_id UUID NOT NULL REFERENCES units(id) ON DELETE RESTRICT,
    requested_by UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
    description TEXT NOT NULL,
    priority TEXT NOT NULL DEFAULT 'MEDIUM' CHECK (priority IN ('LOW', 'MEDIUM', 'HIGH', 'URGENT')),
    status TEXT NOT NULL DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'APPROVED', 'IN_PROGRESS', 'COMPLETED', 'REJECTED')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_by UUID NULL,
    updated_by UUID NULL
);

CREATE INDEX idx_maintenance_requests_tenant_id ON maintenance_requests(tenant_id);
CREATE INDEX idx_maintenance_requests_unit_id ON maintenance_requests(unit_id);
CREATE INDEX idx_maintenance_requests_tenant_status_priority ON maintenance_requests(tenant_id, status, priority);

~~~~


## SOURCE: projects/baiti/backend/src/main/resources/db/migration/V2__tenants.sql

SHA256 of original: 482a9ef78899674d52eae7ca5fc8a2396b52fe713a14f145afdad8a2396b47a1

~~~~text
-- 04_DATABASE_DESIGN.md §4.1 - V2
CREATE TABLE tenants (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug CITEXT NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9-]{3,50}$'),
    name TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE', 'SUSPENDED')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_by UUID NULL,
    updated_by UUID NULL
);

~~~~


## SOURCE: projects/baiti/backend/src/main/resources/db/migration/V20__facilities.sql

SHA256 of original: 8392d300db12bff8851b1ad9c7b0b5930649f8f8c2a60b1d18fe2f1b7ea77b66

~~~~text
-- 04_DATABASE_DESIGN.md §4.7 - V20
CREATE TABLE facilities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
    name TEXT NOT NULL,
    location TEXT NULL,
    capacity INTEGER NULL CHECK (capacity > 0),
    rules TEXT NULL,
    status TEXT NOT NULL DEFAULT 'AVAILABLE' CHECK (status IN ('AVAILABLE', 'MAINTENANCE', 'CLOSED')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_by UUID NULL,
    updated_by UUID NULL,
    CONSTRAINT uq_facilities_tenant_name UNIQUE (tenant_id, name)
);

CREATE INDEX idx_facilities_tenant_id ON facilities(tenant_id);

~~~~


## SOURCE: projects/baiti/backend/src/main/resources/db/migration/V21__facility_bookings.sql

SHA256 of original: 96ab4691d14a7452083b04674181220e3de4bab30fb3a7a0be118b46708864e5

~~~~text
-- 04_DATABASE_DESIGN.md §4.7 - V21
CREATE TABLE facility_bookings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
    facility_id UUID NOT NULL REFERENCES facilities(id) ON DELETE RESTRICT,
    resident_id UUID NOT NULL REFERENCES residents(id) ON DELETE RESTRICT,
    booking_date DATE NOT NULL,
    time_slot TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'APPROVED', 'REJECTED', 'CANCELLED')),
    approved_by UUID NULL REFERENCES users(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_by UUID NULL,
    updated_by UUID NULL
);

CREATE INDEX idx_facility_bookings_tenant_id ON facility_bookings(tenant_id);
CREATE INDEX idx_facility_bookings_facility_id ON facility_bookings(facility_id);
CREATE INDEX idx_facility_bookings_resident_id ON facility_bookings(resident_id);
CREATE UNIQUE INDEX uq_facility_bookings_slot ON facility_bookings(tenant_id, facility_id, booking_date, time_slot) WHERE status IN ('PENDING', 'APPROVED');

~~~~


## SOURCE: projects/baiti/backend/src/main/resources/db/migration/V22__announcements.sql

SHA256 of original: 0c6741f8f81d64b8f936b0b0e8e2ef15d2885430730ccd07b0d0a5a43c940d53

~~~~text
-- 04_DATABASE_DESIGN.md §4.7 - V22
CREATE TABLE announcements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    posted_by UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
    attachment TEXT NULL,
    target_audience TEXT NOT NULL DEFAULT 'ALL' CHECK (target_audience IN ('ALL', 'OWNERS', 'TENANTS')),
    posted_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_by UUID NULL,
    updated_by UUID NULL
);

CREATE INDEX idx_announcements_tenant_id ON announcements(tenant_id);
CREATE INDEX idx_announcements_tenant_posted ON announcements(tenant_id, posted_at DESC);

~~~~


## SOURCE: projects/baiti/backend/src/main/resources/db/migration/V23__events.sql

SHA256 of original: a9a93a8baa833adf08b2e3e60242d17b7500891f7561970af94ed769e7df99e3

~~~~text
-- 04_DATABASE_DESIGN.md §4.7 - V23
CREATE TABLE events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
    title TEXT NOT NULL,
    start_date TIMESTAMPTZ NOT NULL,
    end_date TIMESTAMPTZ NOT NULL,
    location TEXT NULL,
    description TEXT NULL,
    created_by UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_by UUID NULL,
    CONSTRAINT chk_events_date_order CHECK (end_date >= start_date)
);

CREATE INDEX idx_events_tenant_id ON events(tenant_id);
CREATE INDEX idx_events_tenant_start ON events(tenant_id, start_date);

~~~~


## SOURCE: projects/baiti/backend/src/main/resources/db/migration/V24__visitor_pre_registrations.sql

SHA256 of original: b69f87501abebb6f6770839d7a949b84a1a40eb2763118dcf2a665c3ed36875b

~~~~text
-- 04_DATABASE_DESIGN.md §4.7 - V24
CREATE TABLE visitor_pre_registrations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
    resident_id UUID NOT NULL REFERENCES residents(id) ON DELETE RESTRICT,
    visitor_name TEXT NOT NULL,
    visit_date DATE NOT NULL,
    approval_code TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'USED', 'EXPIRED', 'CANCELLED')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_by UUID NULL,
    updated_by UUID NULL,
    CONSTRAINT uq_visitor_pre_reg_approval_code UNIQUE (tenant_id, approval_code)
);

CREATE INDEX idx_visitor_pre_reg_tenant_id ON visitor_pre_registrations(tenant_id);
CREATE INDEX idx_visitor_pre_reg_resident_id ON visitor_pre_registrations(resident_id);
CREATE INDEX idx_visitor_pre_reg_tenant_visit ON visitor_pre_registrations(tenant_id, visit_date);

~~~~


## SOURCE: projects/baiti/backend/src/main/resources/db/migration/V25__visitors.sql

SHA256 of original: 38e11be7789e6611ae7a827185a5e9209f8bb9a4cc851baeb59f1299fecbfb21

~~~~text
-- 04_DATABASE_DESIGN.md §4.7 - V25
CREATE TABLE visitors (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
    resident_id UUID NOT NULL REFERENCES residents(id) ON DELETE RESTRICT,
    pre_registration_id UUID NULL REFERENCES visitor_pre_registrations(id) ON DELETE SET NULL,
    name TEXT NOT NULL,
    vehicle_no TEXT NULL,
    visit_reason TEXT NULL,
    entry_time TIMESTAMPTZ NULL,
    exit_time TIMESTAMPTZ NULL,
    status TEXT NOT NULL DEFAULT 'CHECKED_IN' CHECK (status IN ('CHECKED_IN', 'CHECKED_OUT')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_by UUID NULL,
    updated_by UUID NULL,
    CONSTRAINT chk_visitors_time_order CHECK (exit_time IS NULL OR (entry_time IS NOT NULL AND exit_time >= entry_time))
);

CREATE INDEX idx_visitors_tenant_id ON visitors(tenant_id);
CREATE INDEX idx_visitors_resident_id ON visitors(resident_id);
CREATE INDEX idx_visitors_tenant_active ON visitors(tenant_id) WHERE exit_time IS NULL;

~~~~


## SOURCE: projects/baiti/backend/src/main/resources/db/migration/V26__notifications.sql

SHA256 of original: 804329211af20a2486a6a629150dba4211c1c6e5fe2a3c0da71db53396c47a33

~~~~text
-- 04_DATABASE_DESIGN.md §4.8 - V26
CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    message TEXT NOT NULL,
    is_read BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_by UUID NULL,
    updated_by UUID NULL
);

CREATE INDEX idx_notifications_tenant_id ON notifications(tenant_id);
CREATE INDEX idx_notifications_user_unread ON notifications(user_id, is_read);

~~~~


## SOURCE: projects/baiti/backend/src/main/resources/db/migration/V27__activity_logs.sql

SHA256 of original: 48df62df4c540122730af20ddf9e9e024aa679f4e7aea787f3c7be384d0681ab

~~~~text
-- 04_DATABASE_DESIGN.md §4.8 - V27
CREATE TABLE activity_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
    user_id UUID NULL,
    action TEXT NOT NULL,
    detail JSONB NULL,
    ip_address INET NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_by UUID NULL,
    updated_by UUID NULL
);

CREATE INDEX idx_activity_logs_tenant_id ON activity_logs(tenant_id);
CREATE INDEX idx_activity_logs_tenant_created ON activity_logs(tenant_id, created_at DESC);
CREATE INDEX idx_activity_logs_tenant_user ON activity_logs(tenant_id, user_id);

~~~~


## SOURCE: projects/baiti/backend/src/main/resources/db/migration/V28__enable_rls.sql

SHA256 of original: a1a24fd2d2e843468bfb42a57298d6a434122f20717304d40a2a6d709a01a214

~~~~text
-- 04_DATABASE_DESIGN.md §5 & §6 - V28: Enable Row-Level Security & Policies

-- ============================================================================
-- 1. Tenant-Scoped Tables (24 tables): Enable & Force RLS + Isolation Policy
-- ============================================================================

-- permissions
ALTER TABLE permissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE permissions FORCE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON permissions
    USING (tenant_id = current_setting('app.current_tenant', true)::uuid)
    WITH CHECK (tenant_id = current_setting('app.current_tenant', true)::uuid);

-- roles
ALTER TABLE roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE roles FORCE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON roles
    USING (tenant_id = current_setting('app.current_tenant', true)::uuid)
    WITH CHECK (tenant_id = current_setting('app.current_tenant', true)::uuid);

-- roles_permissions
ALTER TABLE roles_permissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE roles_permissions FORCE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON roles_permissions
    USING (tenant_id = current_setting('app.current_tenant', true)::uuid)
    WITH CHECK (tenant_id = current_setting('app.current_tenant', true)::uuid);

-- users
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE users FORCE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON users
    USING (tenant_id = current_setting('app.current_tenant', true)::uuid)
    WITH CHECK (tenant_id = current_setting('app.current_tenant', true)::uuid);

-- refresh_tokens
ALTER TABLE refresh_tokens ENABLE ROW LEVEL SECURITY;
ALTER TABLE refresh_tokens FORCE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON refresh_tokens
    USING (tenant_id = current_setting('app.current_tenant', true)::uuid)
    WITH CHECK (tenant_id = current_setting('app.current_tenant', true)::uuid);

-- blocks
ALTER TABLE blocks ENABLE ROW LEVEL SECURITY;
ALTER TABLE blocks FORCE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON blocks
    USING (tenant_id = current_setting('app.current_tenant', true)::uuid)
    WITH CHECK (tenant_id = current_setting('app.current_tenant', true)::uuid);

-- units
ALTER TABLE units ENABLE ROW LEVEL SECURITY;
ALTER TABLE units FORCE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON units
    USING (tenant_id = current_setting('app.current_tenant', true)::uuid)
    WITH CHECK (tenant_id = current_setting('app.current_tenant', true)::uuid);

-- residents
ALTER TABLE residents ENABLE ROW LEVEL SECURITY;
ALTER TABLE residents FORCE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON residents
    USING (tenant_id = current_setting('app.current_tenant', true)::uuid)
    WITH CHECK (tenant_id = current_setting('app.current_tenant', true)::uuid);

-- family_members
ALTER TABLE family_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE family_members FORCE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON family_members
    USING (tenant_id = current_setting('app.current_tenant', true)::uuid)
    WITH CHECK (tenant_id = current_setting('app.current_tenant', true)::uuid);

-- payment_methods
ALTER TABLE payment_methods ENABLE ROW LEVEL SECURITY;
ALTER TABLE payment_methods FORCE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON payment_methods
    USING (tenant_id = current_setting('app.current_tenant', true)::uuid)
    WITH CHECK (tenant_id = current_setting('app.current_tenant', true)::uuid);

-- bills
ALTER TABLE bills ENABLE ROW LEVEL SECURITY;
ALTER TABLE bills FORCE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON bills
    USING (tenant_id = current_setting('app.current_tenant', true)::uuid)
    WITH CHECK (tenant_id = current_setting('app.current_tenant', true)::uuid);

-- payments
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments FORCE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON payments
    USING (tenant_id = current_setting('app.current_tenant', true)::uuid)
    WITH CHECK (tenant_id = current_setting('app.current_tenant', true)::uuid);

-- complaint_categories
ALTER TABLE complaint_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE complaint_categories FORCE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON complaint_categories
    USING (tenant_id = current_setting('app.current_tenant', true)::uuid)
    WITH CHECK (tenant_id = current_setting('app.current_tenant', true)::uuid);

-- complaints
ALTER TABLE complaints ENABLE ROW LEVEL SECURITY;
ALTER TABLE complaints FORCE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON complaints
    USING (tenant_id = current_setting('app.current_tenant', true)::uuid)
    WITH CHECK (tenant_id = current_setting('app.current_tenant', true)::uuid);

-- complaint_updates
ALTER TABLE complaint_updates ENABLE ROW LEVEL SECURITY;
ALTER TABLE complaint_updates FORCE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON complaint_updates
    USING (tenant_id = current_setting('app.current_tenant', true)::uuid)
    WITH CHECK (tenant_id = current_setting('app.current_tenant', true)::uuid);

-- maintenance_requests
ALTER TABLE maintenance_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE maintenance_requests FORCE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON maintenance_requests
    USING (tenant_id = current_setting('app.current_tenant', true)::uuid)
    WITH CHECK (tenant_id = current_setting('app.current_tenant', true)::uuid);

-- facilities
ALTER TABLE facilities ENABLE ROW LEVEL SECURITY;
ALTER TABLE facilities FORCE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON facilities
    USING (tenant_id = current_setting('app.current_tenant', true)::uuid)
    WITH CHECK (tenant_id = current_setting('app.current_tenant', true)::uuid);

-- facility_bookings
ALTER TABLE facility_bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE facility_bookings FORCE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON facility_bookings
    USING (tenant_id = current_setting('app.current_tenant', true)::uuid)
    WITH CHECK (tenant_id = current_setting('app.current_tenant', true)::uuid);

-- announcements
ALTER TABLE announcements ENABLE ROW LEVEL SECURITY;
ALTER TABLE announcements FORCE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON announcements
    USING (tenant_id = current_setting('app.current_tenant', true)::uuid)
    WITH CHECK (tenant_id = current_setting('app.current_tenant', true)::uuid);

-- events
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE events FORCE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON events
    USING (tenant_id = current_setting('app.current_tenant', true)::uuid)
    WITH CHECK (tenant_id = current_setting('app.current_tenant', true)::uuid);

-- visitor_pre_registrations
ALTER TABLE visitor_pre_registrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE visitor_pre_registrations FORCE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON visitor_pre_registrations
    USING (tenant_id = current_setting('app.current_tenant', true)::uuid)
    WITH CHECK (tenant_id = current_setting('app.current_tenant', true)::uuid);

-- visitors
ALTER TABLE visitors ENABLE ROW LEVEL SECURITY;
ALTER TABLE visitors FORCE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON visitors
    USING (tenant_id = current_setting('app.current_tenant', true)::uuid)
    WITH CHECK (tenant_id = current_setting('app.current_tenant', true)::uuid);

-- notifications
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications FORCE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON notifications
    USING (tenant_id = current_setting('app.current_tenant', true)::uuid)
    WITH CHECK (tenant_id = current_setting('app.current_tenant', true)::uuid);

-- activity_logs
ALTER TABLE activity_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE activity_logs FORCE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON activity_logs
    USING (tenant_id = current_setting('app.current_tenant', true)::uuid)
    WITH CHECK (tenant_id = current_setting('app.current_tenant', true)::uuid);


-- ============================================================================
-- 2. Platform-Global Tables (tenants, super_admins)
-- ============================================================================

-- tenants: narrow self-row SELECT policy for baiti_app
ALTER TABLE tenants ENABLE ROW LEVEL SECURITY;
ALTER TABLE tenants FORCE ROW LEVEL SECURITY;
CREATE POLICY tenant_self_select ON tenants
    FOR SELECT
    USING (id = current_setting('app.current_tenant', true)::uuid);

-- super_admins: RLS enabled with NO policy for baiti_app (deny-all default)
ALTER TABLE super_admins ENABLE ROW LEVEL SECURITY;
ALTER TABLE super_admins FORCE ROW LEVEL SECURITY;


-- ============================================================================
-- 3. Append-Only Grant Enforcement
-- ============================================================================
-- Revoke UPDATE and DELETE on immutable audit and payment ledgers from application role
REVOKE UPDATE, DELETE ON payments FROM baiti_app;
REVOKE UPDATE, DELETE ON activity_logs FROM baiti_app;

~~~~


## SOURCE: projects/baiti/backend/src/main/resources/db/migration/V3__super_admins.sql

SHA256 of original: 6ca024729e6938439a5fd5ceecde910d7bd59387feb21a84d77520db7f1aa7fa

~~~~text
-- 04_DATABASE_DESIGN.md §4.1 - V3
CREATE TABLE super_admins (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email CITEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    password_hash TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE', 'SUSPENDED')),
    last_login_at TIMESTAMPTZ NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_by UUID NULL,
    updated_by UUID NULL
);

~~~~


## SOURCE: projects/baiti/backend/src/main/resources/db/migration/V4__permissions.sql

SHA256 of original: 648763f74380dba84d00284bbf56dc09e94ba2c377760b2e9dcffa8c18074ded

~~~~text
-- 04_DATABASE_DESIGN.md §4.2 - V4
CREATE TABLE permissions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
    code TEXT NOT NULL,
    module TEXT NOT NULL,
    description TEXT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_by UUID NULL,
    updated_by UUID NULL,
    CONSTRAINT uq_permissions_tenant_code UNIQUE (tenant_id, code)
);

CREATE INDEX idx_permissions_tenant_id ON permissions(tenant_id);

~~~~


## SOURCE: projects/baiti/backend/src/main/resources/db/migration/V5__roles.sql

SHA256 of original: f113629f3ad8af23571418ddcd1b7f14810d1ea6cf03450e98955823f49df983

~~~~text
-- 04_DATABASE_DESIGN.md §4.2 - V5
CREATE TABLE roles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
    name TEXT NOT NULL,
    description TEXT NULL,
    is_system BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_by UUID NULL,
    updated_by UUID NULL,
    CONSTRAINT uq_roles_tenant_name UNIQUE (tenant_id, name)
);

CREATE INDEX idx_roles_tenant_id ON roles(tenant_id);

~~~~


## SOURCE: projects/baiti/backend/src/main/resources/db/migration/V6__roles_permissions.sql

SHA256 of original: 79c86d04e5e4ee42ec4698d73e24da42dd1a67003841044c6e88dbc30c2e7063

~~~~text
-- 04_DATABASE_DESIGN.md §4.2 - V6
CREATE TABLE roles_permissions (
    role_id UUID NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
    permission_id UUID NOT NULL REFERENCES permissions(id) ON DELETE CASCADE,
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_by UUID NULL,
    updated_by UUID NULL,
    PRIMARY KEY (role_id, permission_id)
);

CREATE INDEX idx_roles_permissions_tenant_id ON roles_permissions(tenant_id);
CREATE INDEX idx_roles_permissions_permission_id ON roles_permissions(permission_id);

~~~~


## SOURCE: projects/baiti/backend/src/main/resources/db/migration/V7__users.sql

SHA256 of original: 6bc4a2319bc6e2775d7bb153161c90121898df52317bff650c4953a205aa974b

~~~~text
-- 04_DATABASE_DESIGN.md §4.2 - V7
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
    name TEXT NOT NULL,
    email CITEXT NOT NULL,
    password_hash TEXT NOT NULL,
    role_id UUID NOT NULL REFERENCES roles(id) ON DELETE RESTRICT,
    status TEXT NOT NULL DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE', 'INACTIVE')),
    must_change_password BOOLEAN NOT NULL DEFAULT false,
    last_login_at TIMESTAMPTZ NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_by UUID NULL,
    updated_by UUID NULL,
    CONSTRAINT uq_users_tenant_email UNIQUE (tenant_id, email)
);

CREATE INDEX idx_users_tenant_id ON users(tenant_id);
CREATE INDEX idx_users_role_id ON users(role_id);

~~~~


## SOURCE: projects/baiti/backend/src/main/resources/db/migration/V8__refresh_tokens.sql

SHA256 of original: a5b7c09300d3188724725337f1adeedcd3e4093cf7ff26fe6db288b23690a4a5

~~~~text
-- 04_DATABASE_DESIGN.md §4.2 - V8
CREATE TABLE refresh_tokens (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    token_hash TEXT NOT NULL UNIQUE,
    family_id UUID NOT NULL,
    expires_at TIMESTAMPTZ NOT NULL,
    rotated_at TIMESTAMPTZ NULL,
    revoked_at TIMESTAMPTZ NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_by UUID NULL,
    updated_by UUID NULL
);

CREATE INDEX idx_refresh_tokens_tenant_id ON refresh_tokens(tenant_id);
CREATE INDEX idx_refresh_tokens_user_id ON refresh_tokens(user_id);
CREATE INDEX idx_refresh_tokens_family_id ON refresh_tokens(family_id);
CREATE INDEX idx_refresh_tokens_expires_at ON refresh_tokens(expires_at);

~~~~


## SOURCE: projects/baiti/backend/src/main/resources/db/migration/V9__blocks.sql

SHA256 of original: acba49864b036d6830a9f6564414c601e3226b0e65963091b87eddd97a517a39

~~~~text
-- 04_DATABASE_DESIGN.md §4.3 - V9
CREATE TABLE blocks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
    name TEXT NOT NULL,
    description TEXT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_by UUID NULL,
    updated_by UUID NULL,
    CONSTRAINT uq_blocks_tenant_name UNIQUE (tenant_id, name)
);

CREATE INDEX idx_blocks_tenant_id ON blocks(tenant_id);

~~~~


## SOURCE: projects/baiti/backend/src/test/java/my/baiti/HealthIT.java

SHA256 of original: 0fbcf4595c58a6c6357f087d797bd0266ede116e4d21c7f8519255e46293e990

~~~~text
package my.baiti;

import static org.assertj.core.api.Assertions.assertThat;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;
import java.sql.Statement;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.server.LocalServerPort;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;
import org.testcontainers.containers.PostgreSQLContainer;
import org.testcontainers.junit.jupiter.Testcontainers;

/**
 * P02 skeleton health check: the Spring context boots against a real PostgreSQL 16 container using
 * the two-role model, and {@code GET /actuator/health} responds 200 UP.
 *
 * <p>The container is a singleton (started once in a static block, reused across test classes per
 * the Testcontainers-recommended pattern and blueprint 06_TESTING_STRATEGY §1 speed budget). The
 * two roles are created on the container at start so that the app pool connects as {@code
 * baiti_app} (RLS-bound) and Flyway connects as {@code baiti_migrator} (owner) — mirroring {@code
 * infra/db-init/01_roles.sh}. No migrations exist yet (P03), so Flyway applies nothing.
 */
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@ActiveProfiles("test")
@Testcontainers
class HealthIT {

  static final PostgreSQLContainer<?> POSTGRES =
      new PostgreSQLContainer<>("postgres:16")
          .withDatabaseName("baiti")
          .withUsername("test")
          .withPassword("test");

  static {
    POSTGRES.start();
    bootstrapRoles();
  }

  private static void bootstrapRoles() {
    try (Connection c =
            DriverManager.getConnection(
                POSTGRES.getJdbcUrl(), POSTGRES.getUsername(), POSTGRES.getPassword());
        Statement s = c.createStatement()) {
      s.execute("CREATE ROLE baiti_migrator LOGIN PASSWORD 'test'");
      s.execute("CREATE ROLE baiti_app LOGIN PASSWORD 'test' NOBYPASSRLS");
      s.execute("ALTER DATABASE baiti OWNER TO baiti_migrator");
      s.execute("ALTER SCHEMA public OWNER TO baiti_migrator");
      s.execute("GRANT USAGE ON SCHEMA public TO baiti_app");
    } catch (SQLException e) {
      throw new IllegalStateException("test role bootstrap failed", e);
    }
  }

  @DynamicPropertySource
  static void registerDatasource(DynamicPropertyRegistry registry) {
    // App pool = baiti_app (RLS binds here). Flyway = baiti_migrator (owner) via spring.flyway.*.
    registry.add("spring.datasource.url", POSTGRES::getJdbcUrl);
    registry.add("spring.datasource.username", () -> "baiti_app");
    registry.add("spring.datasource.password", () -> "test");
    registry.add("spring.flyway.url", POSTGRES::getJdbcUrl);
    registry.add("spring.flyway.user", () -> "baiti_migrator");
    registry.add("spring.flyway.password", () -> "test");
  }

  @LocalServerPort int port;

  @Autowired org.springframework.boot.test.web.client.TestRestTemplate rest;

  @Test
  void contextLoads() {
    // context startup itself is the assertion — a failure here means the dual-datasource wiring,
    // Flyway, or security config did not load.
  }

  @Test
  void healthEndpointIsUpAndAnonymous() {
    var response = rest.getForEntity("/actuator/health", String.class);
    assertThat(response.getStatusCode().is2xxSuccessful()).isTrue();
    assertThat(response.getBody()).contains("\"status\":\"UP\"");
  }
}

~~~~


## SOURCE: projects/baiti/CLAUDE.md

SHA256 of original: 93e04fe7e0c79e58c3b70dd933626b8727e8a852c5ea8da40f793b1ef622779b

~~~~text
# BAiTI — Project Agent Rules

> LEVEL 2 under the root Development SOP (`../../CLAUDE.md`). Extends it; never contradicts it.
> **Project**: BAiTI (formerly MyComunity) — multi-tenant SaaS condominium management.
> **State**: pre-code, bootstrap phase. Next packet: **P02** (backend skeleton).

## Source of truth, in order

1. `docs/blueprint/` — the engineering blueprint. **Normative**: `03_ARCHITECTURE.md` §6–7 (tenancy/auth), `04_DATABASE_DESIGN.md` (schema/DDL), `08_ai_packets/` (work orders + executor protocol).
2. `docs/ai-context/` — session state; follow its README resume protocol at session start.
3. Legacy (`MyComunity_PLAN.txt`, data-model PDF) — historical reference only; on any conflict the blueprint wins (`docs/blueprint/00_REPOSITORY_INVENTORY.md §2–3`).

## Stack

Spring Boot 3 / Java 17+ (Temurin 21 on this machine) / Maven 3.9 · PostgreSQL 16 + RLS · Flyway · React 18 + TS + Vite · JUnit 5 + Testcontainers · Vitest.

## Non-negotiables

- **Tenant isolation before features**: no feature module until gate G-RLS (isolation suite I-1…I-9 green — `docs/blueprint/06_TESTING_STRATEGY.md §5`).
- **Dual DB roles**: Flyway runs as `baiti_migrator` (owner); the app runs as `baiti_app` (NOBYPASSRLS). Never merge them — RLS does not bind table owners.
- **TDD**: failing test first, always. Tenancy/security code doubly so.
- **Schema**: only from `04_DATABASE_DESIGN.md`; never from the PDF; deviation register (04 §9) is law. Never edit an applied Flyway migration.
- **Money**: NUMERIC/BigDecimal end-to-end; floats are a defect.
- **No secrets in the repo**: env vars only; `.env` is gitignored; `.env.example` documents the contract.
- **Cross-tenant responses are 404**, never 403.
- **Evidence before claims**: command output captured for every "done" (verification-before-completion).

## Commit & git workflow (approval required)

1. Stage specific paths (never `git add -A`).
2. Draft the message → present to Faisal → he edits/approves → then commit.
3. Message format: [shared workspace commit SOP](../../standards/COMMIT_MESSAGES.md). Use its shared template and truthful review status; the approval step above still applies.
4. **Never push** without an explicit "push" instruction. Repo remote (when created): `github.com/FaisalHanafi98/baiti`, private.
5. No direct commits to `main`/`dev` once branches/protection exist; feature branches + PRs.

## Allowed commands

`./mvnw verify | test | spring-boot:run` · `npm ci | run dev | test | run build | run lint` · `docker compose -f infra/docker-compose.yml up -d | down` · `git status | diff | log | add <paths> | commit` (post-approval) · `gh` read operations.

## Forbidden

Pushing; force-push; hard reset; editing applied migrations; hand-editing `frontend/src/api/types.gen.ts`; committing `.env`/secrets/real personal data (PDPA); `--dangerously-skip-permissions`; weakening isolation/authz tests to pass a build; creating artifacts under the old "MyComunity" name.

## Session duties

At session end (per `docs/ai-context/README.md`): update `docs/ai-context/01_CURRENT_STATUS.md`, add a `02_SESSION_HISTORY/` entry, file test evidence under `06_TESTING_EVIDENCE/` when tests ran.

~~~~


## SOURCE: projects/baiti/CURRENT_MODULE_STATE.md

SHA256 of original: 2858a681113ca02c2a2279d8279e691d990b8297e6c1c5a14fcc8526240cedee

~~~~text
# CURRENT_MODULE_STATE

> Living engineering state file. Update at every module boundary and at every session end.
> Last updated: 08 July 2026 (P02 committed at 794a641 — compile-verified; Docker-gated DoD open)

```
Current Epic:      E1 Foundation (blueprint 07_IMPLEMENTATION_ROADMAP §1)
Current Module:    P04 Core domain entities and JPA mappings — COMMITTED (9e6e22d)
Next Module:       P05 Security & Tenancy wiring (JWT filter + TenantContext + @TenantId resolver)
Status:            P04 entities and Spring Data repositories complete across all 26
                   relations. Compile-verified and Spotless clean (55 Java classes).

Completed:
- P02 backend skeleton authored and compile-verified.
- P03 database migrations V1–V28 authored and committed (4e7e257, 807e560, f82927c).
- P04 core JPA domain entities and Spring Data repositories authored across all 11 domain
  packages (TenantAwareBaseEntity, Tenant, SuperAdmin, User, Role, Permission, Block, Unit,
  Resident, FamilyMember, PaymentMethod, Bill, Payment, Complaint, ComplaintCategory,
  ComplaintUpdate, MaintenanceRequest, Facility, FacilityBooking, Announcement, Event,
  Visitor, VisitorPreRegistration, Notification, ActivityLog, RefreshToken).
- Fixed mvnw.cmd to safely handle single quotes in directory paths.
- Verified: mvn spotless:apply test-compile = BUILD SUCCESS (55 classes compiled).

Still open (Docker-gated, P02 DoD):
- U1 ./mvnw verify (HealthIT on Testcontainers PG16) — needs Docker daemon
- U2 ./mvnw spring-boot:run against compose DB + current_user=baiti_app log proof
- U3 compose role checks (also closes P01 residue)
- U4 full verify incl. JaCoCo report
- Docker daemon currently unavailable (installation problem; user deferred)

Carried over (unchanged from prior session):
- Physical folder rename to `baiti` (locked by any live session; run when none active:
  Rename-Item "C:\Users\asbou\Desktop\Work\Development\Anep's Project (Baiti)" -NewName "baiti")
- G-PUSH: remote target decided (FaisalHanafi98/baiti private); creation/push needs explicit instruction.

Blocked:
- P02 full DoD blocked only by the Docker daemon.
- P03 must not start until P02 DoD is fully green (HealthIT + boot proof evidenced).

Regression Risk:   None in production sense (no deployed code). Compile-verified only; runtime
                   behaviour unproven until Docker is back.

Master Plan:       docs/plans/EXECUTION_PLAN_v1.md (complete externalised execution plan)

Next Action:       1) Fix Docker (user). 2) Run U1–U4 (docs/audits/PHASE1_BACKEND_BOOTSTRAP_EVIDENCE.md
                   §5), append results to the evidence file. 3) Commit the evidence refresh + this
                   state file. 4) Start P03 (PACKET_03).

Quality Gate:      P02 DoD PARTIALLY met — compile + Spotless GREEN; HealthIT + boot proof PENDING
                   Docker. G-RLS not applicable yet (arrives with P05).
```

~~~~


## SOURCE: projects/baiti/docs/adr/0001-project-naming.md

SHA256 of original: e40bfcb133958e0e488d801e6c47c91e53ed9a7d46bf1f25485ad99c6c7688c5

~~~~text
# ADR-0001 — Project Naming: BAiTI

**Status**: Accepted (user-confirmed 2026-07-07) · **Context date**: rename first mandated 2026-05-19 (`docs/audits/BAITI_LAUNCH_PROMPT.md`)

## Context

The project was planned as "MyComunity" (single-m, after the source data-model PDF). On 2026-05-19 it was renamed **BAiTI**. The working folder was still `Anep's Project (Baiti)` and no code/package/repo names existed yet — the cheapest possible moment to fix naming for good.

## Decision

| Artifact | Name |
|---|---|
| Project | **BAiTI** |
| Folder | `baiti` (rename approved 2026-07-07; execution pending a session file-lock — run `Rename-Item "…\Anep's Project (Baiti)" -NewName "baiti"` after closing the locking session) |
| GitHub repo | `github.com/FaisalHanafi98/baiti`, **private** |
| Java package root | `my.baiti` |
| Application class | `BaitiApplication` |
| Prod subdomain pattern | `{tenant-slug}.baiti.app` (domain purchase TBD at P18) |

Legacy files (`MyComunity_PLAN.txt`, `MyComunity 1.0 data model.pdf`, pre-2026-07 `docs/ai-context/` content) keep their names for traceability. Every artifact created from bootstrap onward uses BAiTI naming; a new file bearing the old name is a review-rejection.

## Consequences

- No code-level rename debt will ever exist (rename landed before line 1 of code).
- Historical docs mention MyComunity; readers are redirected by `docs/blueprint/00_REPOSITORY_INVENTORY.md §3.5`.

~~~~


## SOURCE: projects/baiti/docs/adr/0002-monolith-monorepo.md

SHA256 of original: 58e15fa68ad6309129a6606a5d3b4bc4c801827d1ecddd397053cd8870a556fb

~~~~text
# ADR-0002 — Modular Monolith in a Monorepo

**Status**: Accepted · **Full rationale**: `docs/blueprint/03_ARCHITECTURE.md §1–2` (this ADR is the durable pointer)

## Decision

One Spring Boot deployable (`backend/`, package-by-feature under `my.baiti`, boundaries enforced by ArchUnit tests) + one React SPA (`frontend/`) + shared infra and docs, in a single repository. Shared-schema multi-tenancy on one PostgreSQL cluster, row-isolated via RLS.

## Why

- Two part-time developers: a monolith maximises velocity and keeps critical transactions (tenant onboarding, bill+payment) single-boundary.
- Monorepo keeps schema, API contract, and generated client types in lockstep — one PR changes all three.
- Package-by-feature + interface-only cross-calls keeps a future service-extraction path open without paying distribution costs now.
- Schema-per-tenant was rejected: migration fan-out and pool fragmentation at the 50-tenant design ceiling outweigh its isolation gains, which RLS already provides at the row level.

## Revisit triggers

A whale tenant dominating load (extraction seam documented at `TenantAwareDataSource`), or a team size where independent deploys beat shared velocity. Any such move requires a superseding ADR.

~~~~


## SOURCE: projects/baiti/docs/ai-context/00_PROJECT_SOURCE_OF_TRUTH.md

SHA256 of original: 289bb02813dfbee3b836ba60cad1575c10558f0ea8bd34d1184e238df151339b

~~~~text
# MyComunity — Project Source of Truth

> **Last Verified**: 2026-05-10
> **Evidence Basis**: Direct file inspection of `Anep's Project/` folder
> **Confidence**: HIGH for planning facts; UNVERIFIED for execution state (no code exists yet)

---

## Stable Project Facts

### Purpose
Multi-tenant SaaS condominium/community management system. One deployment serves N condos (tenants). Each condo's data is completely isolated from others.

### Collaborators
- **Faisal** ([collaborator email omitted]) — backend lead, architecture, schema, auth
- **Anep** — frontend lead (React UI). Stack alignment meeting was planned for 2026-04-08.

### Confirmed Tech Stack (VERIFIED — documented in `MyComunity_PLAN.txt` 2026-04-08)

| Layer | Technology |
|---|---|
| Backend | Spring Boot 3.x, Java 17 (Amazon Corretto), Maven |
| Database | PostgreSQL 16 with Row-Level Security (RLS) |
| ORM | Spring Data JPA / Hibernate |
| Auth | Spring Security + JWT (HS256), bcrypt cost 12 |
| Frontend | React 18 + TypeScript + Vite |
| Styling | Tailwind CSS + Headless UI |
| State / Data | TanStack Query + Zustand |
| Forms | React Hook Form + Zod |
| HTTP client | Axios with JWT refresh interceptor |
| API spec | OpenAPI 3 (auto-generated types via `openapi-typescript`) |
| Routing | React Router v6 |
| Testing backend | JUnit 5 + Mockito + Testcontainers (PostgreSQL) |
| Testing frontend | Vitest + React Testing Library |
| E2E | Playwright (post-MVP) |
| Migrations | Flyway |
| CI/CD | GitHub Actions |
| Local infra | Docker Compose (postgres:16 + pgadmin) |

### Repository Layout (PLANNED — not yet created)

```
MyComunity/
├── backend/                    # Spring Boot 3.x (Maven)
│   ├── src/main/java/my/comunity/...
│   ├── src/main/resources/
│   │   ├── application.yml
│   │   ├── application-dev.yml
│   │   ├── application-prod.yml
│   │   └── db/migration/       # Flyway V1__*.sql ...
│   └── pom.xml
├── frontend/                   # Vite + React 18 + TypeScript
│   ├── src/
│   ├── tests/
│   ├── package.json
│   └── vite.config.ts
├── infra/
│   ├── docker-compose.yml      # postgres + pgadmin (dev)
│   ├── Dockerfile.backend
│   └── Dockerfile.frontend
├── docs/
│   ├── ai-context/             # This archive
│   ├── specs/
│   ├── plans/
│   └── adr/
├── .github/workflows/
├── .gitignore
├── .env.example
├── README.md
└── CLAUDE.md
```

### Naming Conventions

- Java package root: `my.comunity` (single-m, matching project name)
- Table names: snake_case, plural
- Java classes: PascalCase
- API endpoints: REST, kebab-case paths (e.g. `/api/complaints`, `/api/facility-bookings`)
- Flyway files: `V{n}__{description}.sql` (incrementing, never edit after run)
- Commits: `type(scope): description` (Conventional Commits)

### User Roles (from data model + plan)

| Role | Description |
|---|---|
| Super Admin | Manages tenants; cross-tenant access |
| Admin | Tenant-level admin; manages users, roles, settings |
| Manager | Operations; approves complaints, manages facilities |
| Resident | Views own unit/bills; submits complaints |
| Guard | Manages visitors at entry points |

### Architecture Principles (NON-NEGOTIABLE)

1. **Multi-tenant from day 1** — every domain table has `tenant_id UUID NOT NULL REFERENCES tenants(id)`
2. **Three-layer tenant isolation** — JWT claim → TenantContext (ThreadLocal) → PostgreSQL RLS
3. **RLS is mandatory** — `SET LOCAL app.current_tenant = '<uuid>'` per request, enforced at DB layer
4. **Package-by-feature** — not package-by-layer
5. **Every domain entity extends `TenantAwareBaseEntity`** — enforced by ArchUnit test
6. **TDD mandatory** — failing test first, then implementation
7. **No secrets in commits** — `.env.example` only, pre-commit hook required
8. **No direct pushes to `main` or `dev`** — PRs only
9. **Commit workflow** — Faisal drafts message → user reviews/edits → Faisal commits. Never auto-push.

### Data Model — 23 Tables (22 from PDF + tenants added)

| Domain | Tables |
|---|---|
| Tenancy (added) | `tenants` |
| Property | `blocks`, `units` |
| People / RBAC | `users`, `roles`, `permissions`, `roles_permissions`, `residents`, `family_members` |
| Finance | `bills` (normalized from PDF's `billings`), `payments`, `payment_methods` |
| Complaints | `complaints`, `complaint_categories`, `complaint_updates` (normalized from PDF's `complaints_updates`) |
| Maintenance | `maintenance_requests` |
| Facilities | `facilities`, `facility_bookings` |
| Community | `announcements`, `events` |
| Visitors | `visitors`, `visitor_pre_registrations` |
| System | `notifications`, `activity_logs`, `refresh_tokens` |

**Typo corrections from PDF (do NOT replicate):**
- `residents.resident_type` → enum `OWNER | TENANT`
- `announcements.tittle` → `title`
- `events.tittle` → `title`
- `events.loacation` → `location`
- `notifications.messaage` → `message`
- `billings` → `bills`
- `complaints_updates` → `complaint_updates`

### Planned Flyway Migration Sequence (PLANNED)

V1 → extensions (uuid-ossp, pgcrypto)
V2 → tenants
V3 → blocks, V4 → units
V5–V8 → permissions, roles, roles_permissions, users
V9 → residents, V10 → family_members
V11–V13 → payment_methods, bills, payments
V14–V16 → complaint_categories, complaints, complaint_updates
V17 → maintenance_requests
V18 → facilities, V19 → facility_bookings
V20 → announcements, V21 → events
V22 → visitors, V23 → visitor_pre_registrations
V24 → notifications, V25 → activity_logs
V26 → enable_rls (RLS policy on every domain table)
V27 → seed_roles_permissions (template per tenant)
V28 → refresh_tokens
V29 → seed_dev_data (TWO synthetic tenants)

### JWT + Auth Design (PLANNED)

- Access token: 15 min, HS256, claims = `userId`, `tenantId`, `roles`, `permissions`
- Refresh token: 7 days, rotating, stored server-side in `refresh_tokens` table
- Endpoints: `POST /auth/login`, `POST /auth/refresh`, `POST /auth/logout`, `GET /auth/me`
- Tenant resolution dev: `X-Tenant-Slug` header
- Tenant resolution prod: subdomain (`condoA.mycomunity.app`)

### Test Coverage Targets (PLANNED)

- Backend: ≥70% line coverage (JaCoCo enforced in CI)
- Frontend: ≥60% line coverage (Vitest)
- Integration: All repositories + controllers (Testcontainers)
- Cross-tenant isolation: Mandatory test proving tenant A cannot read tenant B

### Links to Planning Documents

| Document | Location | Status |
|---|---|---|
| Full SDLC Plan | `MyComunity_PLAN.txt` | VERIFIED — current, comprehensive |
| Meeting Brief (Anep) | `meeting/01_MEETING_BRIEF.md` | VERIFIED — prep doc for 2026-04-08 meeting |
| Stack Rationale | `meeting/02_STACK_RATIONALE.md` | VERIFIED — current |
| Spring Boot Refresher | `meeting/03_SPRINGBOOT_REFRESHER.md` | VERIFIED — reference doc |
| React Refresher | `meeting/04_REACT_REFRESHER.md` | VERIFIED — reference doc |
| Original Data Model | `MyComunity 1.0 data model.pdf` | VERIFIED — source schema (22 tables) |
| Old Session Init (pre-stack-decision) | `.orchestrator/sessions/MYCOMUNITY_SESSION_2026-04-01.md` | STALE DOC — stack options listed, not yet decided |

---

## What Is NOT Stable (Do Not Treat as Fixed)

- **Directory name**: still `Anep's Project` — pending rename to `MyComunity`
- **GitHub repo location**: unresolved (personal account vs shared org)
- **Anep alignment**: meeting was planned but outcome UNVERIFIED
- **Deployment target**: deferred to Phase 11
- **Mobile timeline**: deferred
- **Language support**: English only confirmed; BM not decided
- **Billing currency**: MYR assumed, multi-currency not decided
- **Super-admin model**: recommended `super_admins` table but not finalized

~~~~


## SOURCE: projects/baiti/docs/ai-context/01_CURRENT_STATUS.md

SHA256 of original: e6d8ce79b3b696cad0f7ab96196ecd9da994f0edc9f2ce30a0b8f469e30a53c5

~~~~text
# BAiTI — Current Status

## Workspace location update — 16 October 2026

The repository moved from `Development/Anep's Project (Baiti)` to
`Development/projects/baiti` during the authorized workspace reorganization.
The workspace instruction pointer in `CLAUDE.md` now uses `../../CLAUDE.md`.
Existing source changes, including the modified migration and untracked
frontend plan, were preserved. No application build, database operation,
deployment, or dependency upgrade was performed. The application-status
sections below were not revalidated by this directory-only task.
See `02_SESSION_HISTORY/2026-10-16_workspace_reorganization.md`.

> **Last Updated**: 2026-08-24 (P04 completed and committed at `9e6e22d`, `2b5cd7c` — compile & Spotless GREEN across 55 Java classes).
> **Updated By**: Antigravity AI (Reviewed manually by Faisal)
> **Evidence Basis**: Direct repository inspection, `cmd /c mvnw.cmd spotless:apply test-compile` (BUILD SUCCESS in 11.7s), and Git commit log.
> **Project name**: BAiTI (multi-tenant condominium management platform)

---

## Current Goal

Proceed to **Packet 05 (Security & Tenancy Wiring)**: implement JWT authentication filter, `TenantContext`, `@TenantId` multi-tenancy resolver, and Spring Security RBAC chain.

## What Changed 2026-08-23 (P03 Database Migrations V1–V28)

Authored all 28 Flyway SQL database migrations in `backend/src/main/resources/db/migration/` covering all 26 relational entities, tenant row-level security (RLS) enforcement, and append-only grants (commits `4e7e257`, `807e560`, `f82927c`).

## What Changed 2026-08-24 (P04 Core Domain Entities & Repositories)

Mapped all 26 relational tables to JPA entities extending `TenantAwareBaseEntity` with Hibernate 6 `@TenantId` and Spring Data JPA repositories across all 11 domain packages. Fixed `mvnw.cmd` single-quote path handling. Verified with `mvn spotless:apply test-compile` (BUILD SUCCESS, 55 classes) (commits `9e6e22d`, `2b5cd7c`).

## What Changed This Session (2026-07-07)

**The complete engineering blueprint now exists at `docs/blueprint/`** — nine documents + 19 AI implementation packets. It supersedes `MyComunity_PLAN.txt` and all older planning facts where they conflict (`docs/blueprint/00_REPOSITORY_INVENTORY.md §2`). Discovery corrected several defects in the old plan:

| Finding | Where fixed |
|---|---|
| PDF holds **23** tables, not 22; final schema = **26 relations** | blueprint 00 §3.1, 04 §2 |
| 8 additional PDF typos (incl. `premission_id`, `submitted at`, `update_at`, singular `block`/`notification`) | 04 §9 deviation register (complete list) |
| Migration ordering defect (`refresh_tokens` after RLS; numbering conflict §5.4 vs §8) | corrected sequence V1–V28, 04 §6 |
| **RLS would not have bound the table owner** — no migrator/app role split existed in any doc | 03 §6.2 dual roles + FORCE RLS + CI canary |
| `SET LOCAL` interceptor design was a no-op outside transactions | 03 §6.3 pool-safe `TenantAwareDataSource` |
| `payments.payment_method` free text vs `payment_methods` table | 04 §4.5 FK normalization |
| Missing SRS / use cases / access matrix / threat model / UAT / DR plans (2026-05-19 audit gaps) | blueprint docs 01, 02, 05, 06 |

## What Changed This Session (2026-07-08, session 2 — P02 authoring)

P02 (backend skeleton) was **authored and compile-verified**, but not yet committed (pending Faisal's
approval) and not yet runtime-verified (Docker daemon unavailable). Full detail in
`docs/audits/PHASE1_BACKEND_BOOTSTRAP_EVIDENCE.md`.

| Item | Status |
|---|---|
| `backend/` Maven project (Spring Boot 3.3.5 / Java 17) + wrapper (Maven 3.9.9) | CREATED |
| `DataSourceConfig` dual-role wiring (`baiti_app` pool + Flyway `baiti_migrator` via props) | CREATED |
| `SecurityConfig` (`/actuator/health` permitAll until P05) + `StartupDiagnostics` (logs current_user) | CREATED |
| `application.yml` + dev/test/prod profiles (ddl-auto validate, prod no secret defaults) | CREATED |
| `HealthIT` (singleton PG16 Testcontainer, dual-role, health UP) | CREATED (not executed) |
| `mvn test-compile` = BUILD SUCCESS; Spotless clean; 5 classes compiled | **VERIFIED** |
| `./mvnw verify` (HealthIT) + `spring-boot:run` boot proof + compose role checks | **UNVERIFIED — Docker-gated** |

## What Changed 2026-07-25 (frontend strategy session — paper only)

`docs/plans/FRONTEND_FOUNDATION_v1.md` (DRAFT) now exists: IA (one SPA, three
role-shaped surfaces), five journey wireflows, design-system/token + tenant
theming architecture, RN-portability guardrails, phased roadmap gated behind
G-RLS + Anep ratification, and a sign-off register (D-A1…A7 for Anep;
D-F1…F3 for Faisal — note **D-F2: BigDecimal must serialise as JSON string
before the first frozen OpenAPI contract**). No code, no commits. Details:
`02_SESSION_HISTORY/2026-07-25_frontend_foundation_strategy.md`.

## Current Blockers (updated 2026-07-08, session 2)

| Blocker | Gate | Status |
|---|---|---|
| Dev environment | P00 | **DONE with one deferral** — Java 21 ✓, Maven 3.9.16 installed ✓, Node 24 ✓, git ✓, gh (FaisalHanafi98) ✓; **Docker daemon not starting — deferred by user (installation problem)**; required again now for P02 DoD (Testcontainers) and P01 residue (compose role checks). Evidence: `docs/audits/PHASE0_VERIFICATION.md` |
| P02 DoD (HealthIT + boot proof) | P02 | **BLOCKED on Docker** — `./mvnw verify` and `spring-boot:run` need the daemon; compile + Spotless already GREEN |
| Folder rename → `baiti` | G-NAME | **APPROVED**; physical rename blocked by the running session's file lock — run after closing the session: `Rename-Item "...\Anep's Project (Baiti)" -NewName "baiti"` |
| Anep alignment | G-ANEP | **CLEARED** — `meeting/05_OUTCOME.md` (user confirmation) |
| GitHub repo location | G-PUSH | **DECIDED** — `FaisalHanafi98/baiti` private; actual push still needs explicit instruction |
| Deployment target | D3 | **DECIDED** — Fly.io SG (used at P18) |

## Current Code / Database / Testing State

**P02 backend skeleton exists** (untracked, uncommitted): `backend/` Maven project with 4 main
classes + `HealthIT`; `mvn test-compile` = BUILD SUCCESS; Spotless clean. **No runtime verification
yet** — `HealthIT` not executed (Docker down). **No database** has ever run (Docker never came up).
`infra/docker-compose.yml` + `infra/db-init/01_roles.sh` still unverified. No migrations yet (P03).

## SDLC Phase Status (blueprint milestones)

| Milestone | Status |
|---|---|
| Blueprint (this package) | **DONE 2026-07-07** |
| M0 environment (P00) | **DONE** (Docker deferred) |
| M1 foundation (P01–P03) | **IN PROGRESS** — P01 done (commit `467d574`); P02 authored (compile-verified, Docker-gated DoD open, uncommitted); P03 not started |
| M2 security core (P04–P05, G-RLS) | NOT STARTED |
| M3 rails (P06–P07) | NOT STARTED |
| M4 v1.0 modules (P08–P12) | NOT STARTED |
| M5 hardening · M6 go-live · M7 v1.x | NOT STARTED |

## Next 5 Recommended Actions

1. **User**: resolve the Docker daemon (installation problem) — it unblocks the P02 DoD and the P01 compose role checks.
2. **Agent**: once Docker is up, run U1–U4 (`docs/audits/PHASE1_BACKEND_BOOTSTRAP_EVIDENCE.md §5`): `./mvnw verify` (HealthIT) → `spring-boot:run` boot proof (current_user=baiti_app) → compose role checks; append results to the evidence file.
3. **Faisal**: review the P02 files + evidence; approve the commit message; then commit (per CREAMS SOP — no auto-commit).
4. Execute **P03** — all 28 migrations V1–V28 with `MigrationIT` (closes the `fail-on-missing-locations` relaxation).
5. Execute **P04–P05** — entities + the security/tenancy core, exiting at **G-RLS** with the isolation suite green.

## Do-Not-Repeat List (updated)

Everything from the previous list still applies (no PDF typos, no `git add -A`, no pushes, no auto-commits, no editing applied migrations, TDD always, no code in P00/P01) **plus**:
- Do NOT treat `MyComunity_PLAN.txt` migration numbering as current — `docs/blueprint/04_DATABASE_DESIGN.md §6` is the only sequence.
- Do NOT run the app and Flyway as the same DB role — dual-role rule (blueprint 03 §6.2).
- Do NOT start any feature module before gate G-RLS evidence exists.
- Do NOT create new artifacts under the MyComunity name.

~~~~


## SOURCE: projects/baiti/docs/ai-context/02_SESSION_HISTORY/2026-07-07_blueprint_session.md

SHA256 of original: 1f21e1bc9b1ed5eea723cf827770bd0c869270463809ac0ed885b0837ddd1d3c

~~~~text
# Session — 2026-07-07 · Engineering Blueprint Programme

> **Agent**: Claude (Fable 5), Claude Code
> **Mandate**: Master SDLC planning & architecture programme (10 phases, no application code)
> **Result**: Complete engineering blueprint produced at `docs/blueprint/` (9 documents + 19 AI implementation packets)

## What was done

1. **Phase 1 discovery**: every repository file read, including the full data-model PDF. Inventory + contradiction ruling: `docs/blueprint/00_REPOSITORY_INVENTORY.md`.
2. **Phases 2–8**: SRS (`01`), system analysis with state machines/journeys/access matrix (`02`), architecture with normative tenancy design (`03`), full 26-relation database design with corrected V1–V28 migration sequence (`04`), quality attributes with STRIDE threat model (`05`), testing strategy with the I-1…I-9 isolation release gate (`06`), roadmap with milestones/gates/risks (`07`).
3. **Phase 9**: executor protocol + packets P00–P18 (`08_ai_packets/`).
4. **Phase 10**: master index (`docs/blueprint/README.md`), this session record, refreshed `01_CURRENT_STATUS.md`.

## Key findings (defects in prior planning, now corrected)

- PDF table count is 23 (docs said 22) → final schema 26 relations.
- 8 additional PDF typos beyond the old correction list (complete register: blueprint 04 §9).
- Migration-order defect: `refresh_tokens` created after the RLS migration; internal numbering conflict in the old plan.
- **RLS owner-bypass gap**: no doc separated the Flyway (owner) role from the runtime role — without `baiti_migrator`/`baiti_app` + `FORCE ROW LEVEL SECURITY`, RLS would silently not bind. This was the highest-value catch of the session (risk RR-2).
- `SET LOCAL` outside a transaction is a no-op → replaced with pool-safe set/reset datasource wrapper.
- `payments.payment_method` denormalization fixed to FK.

## Decisions taken (decided-but-reversible baselines, flagged in blueprint 00 §5)

D4 MYR-only + currency column · D5 EN-only but i18n-scaffolded · D6 separate `super_admins` table · templates-in-code for role/permission seeding · token storage = memory access + httpOnly refresh cookie · dev seeding via `DevDataInitializer` (no SQL seeds).

## Open items for the user

- G-NAME: confirm folder rename to `baiti`.
- G-ANEP: record meeting outcome (`meeting/05_OUTCOME.md`) — blocks frontend packets only.
- G-PUSH: GitHub location/visibility — blocks first push only.
- D3: deployment target — needed at M5 exit; matrix in blueprint 03 §12.

## State on exit

Zero code, no git repo (unchanged — by mandate). Next action: Packet P00. Resume protocol: `docs/ai-context/README.md`; planning source of truth: `docs/blueprint/`.

~~~~


## SOURCE: projects/baiti/docs/ai-context/02_SESSION_HISTORY/2026-07-08_bootstrap_session.md

SHA256 of original: adfdae6b5a82246aabc224f4f9584da7509ef5019005040d0a141ac5cf02385c

~~~~text
# Session — 2026-07-08 · P00 + P01 Execution & Handover

> **Agent**: Claude (Fable 5), Claude Code · **Follows**: 2026-07-07 blueprint session (same conversation)

## Done

- User approved all pending decisions ("yes to all"): G-ANEP cleared (`meeting/05_OUTCOME.md`), D2 = FaisalHanafi98/baiti private, D3 = Fly.io SG, G-NAME approved.
- **P00**: toolchain verified; Maven 3.9.16 installed manually (winget has no Apache.Maven — legacy plan corrected); **Docker deferred by user** (daemon would not start). Evidence: `docs/audits/PHASE0_VERIFICATION.md`.
- **P01**: full bootstrap authored; `git init` on `main`; root commit `467d574` (72 files, 6 021 insertions), tree clean.
- Commit-message convention corrected by user mid-session: BAiTI follows the **CREAMS commit SOP** (structured body, "Verified that" list, `[Assisted by AI, reviewed manually by Faisal]` footer, no AI Co-Authored-By trailers). Embedded in `CLAUDE.md` §commit and `.gitmessage`.
- Session-pause handover produced: `docs/ai-context/ENGINEERING_HANDOVER_2026-07-08.md` + living `CURRENT_MODULE_STATE.md` at repo root.

## Deviations / notes

- Folder rename to `baiti` blocked by the running session's file lock — command documented in the handover §4; ACCEPTED DEVIATION (temporary).
- Compose stack authored but unverified (Docker) — P01 DoD carries this as a recorded deferral, to be closed before P02.

## State on exit

Stable checkpoint: one commit on `main`, no remote, clean tree, no application code. **Next: P01 residue (Docker + rename), then packet P02. Do not start P02 without user instruction.**

~~~~


## SOURCE: projects/baiti/docs/ai-context/02_SESSION_HISTORY/2026-07-08_p02_authoring_session.md

SHA256 of original: bcc62b157ddd38b47a846a78a0243dc519f60914ed1bc31e8da97703ac7e43fe

~~~~text
# Session — 2026-07-08 · P02 Backend Skeleton Authoring

> **Agent**: OpenCode (glm-5.2) · **Follows**: 2026-07-08 bootstrap session (P00 + P01)
> **Entry point used**: CLAUDE.md → docs/ai-context/README.md → 01_CURRENT_STATUS.md →
> CURRENT_MODULE_STATE.md → docs/plans/EXECUTION_PLAN_v1.md §9 → PACKET_02

## Context on entry

Resumed from the cross-model handover. Verified repo state: `main`, 3 commits (`467d574`, `3525b39`,
`f08edb5`), working tree clean, no remote. Confirmed the two P01 residue items (Docker + folder
rename) were still open. Docker daemon re-checked — still down (`dockerDesktopLinuxEngine` pipe not
found; CLI v29.5.3 installed). Folder rename still impossible from inside the session (dir lock).

## Decisions taken (with user)

- User instructed: **skip all Docker-related tasks** (installation problem on the machine).
- User approved **authoring P02 now without Docker**: all files written, verification + commit
  deferred until Docker is back and Faisal approves. State files updated to "P02 authored,
  unverified" accordingly.

## Done

- **P02 backend skeleton authored** under `backend/` (untracked):
  - `pom.xml` — Spring Boot 3.3.5 parent, Java 17; deps web/validation/actuator/security/data-jpa/
    flyway(+pg)/postgres/lombok/springdoc 2.6.0/micrometer-prometheus; test deps incl. testcontainers
    + archunit 1.3.0; plugins spring-boot/ surefire+failsafe `*IT` split/ spotless 2.43.0 (GJF
    1.21.0)/ jacoco 0.8.12/ owasp dep-check 10.0.4 in `ci` profile. bucket4j deferred to P05.
  - Maven wrapper generated via `mvn -N wrapper:wrapper` → `.mvn/wrapper/maven-wrapper.properties`
    (pinned to Maven 3.9.9, only-script distribution) + `mvnw`/`mvnw.cmd`. Fixed a truncated
    `distributionUrl` (PowerShell split `-Dmaven=3.9.9` → "3"); set it to 3.9.9 explicitly.
  - `BaitiApplication`, `DataSourceConfig` (dual-role: `@Primary` Hikari `baiti_app` bean + Flyway
    `baiti_migrator` via `spring.flyway.url/user/password`), `SecurityConfig` (`/actuator/health`
    permitAll, P05 replaces), `StartupDiagnostics` (logs `current_user` + tenant GUC at boot).
  - `application.yml` + `application-dev/test/prod.yml` (ddl-auto validate everywhere; dev imports
    optional `.env` with defaults; prod has NO secret defaults).
  - `db/migration/.gitkeep` + `flyway.fail-on-missing-locations: false` (until P03).
  - `HealthIT` — singleton PG16 Testcontainer, creates `baiti_app`/`baiti_migrator` on start,
    `@DynamicPropertySource` wires both datasources; asserts context loads + health 200 UP.
- **VERIFIED (no Docker)**: `mvn test-compile` = **BUILD SUCCESS**; Spotless check clean (5 files);
  4 main classes + HealthIT compiled; resources on classpath. One compile error fixed
  (`jdbc.query` → `queryForObject` in `StartupDiagnostics`).
- Evidence filed: `docs/audits/PHASE1_BACKEND_BOOTSTRAP_EVIDENCE.md` (verified vs unverified tables).
- State files updated: `CURRENT_MODULE_STATE.md`, `01_CURRENT_STATUS.md`, this entry.

## Deviations / notes

- Two files added beyond the packet's explicit list, both justified in the evidence file:
  `SecurityConfig.java` (needed for the stated "health open, rest 401" behaviour) and
  `StartupDiagnostics.java` (supports the DoD current_user log proof).
- TDD "failing test first" for `HealthIT` could not be observed — test needs Docker. Recorded as an
  accepted Docker-driven deferral, not a skipped step.
- Folder rename remains blocked by the live session's dir lock (carried over, unchanged).

## State on exit

P02 authored and compile-verified but **not committed** (pending Faisal's approval) and **not
runtime-verified** (Docker-gated DoD items U1–U4 open). Working tree: untracked `backend/` + the new
evidence file + modified state files. **Next: fix Docker → run U1–U4 → Faisal approves → commit P02
→ start P03. No commit made this session.**

~~~~


## SOURCE: projects/baiti/docs/ai-context/02_SESSION_HISTORY/2026-07-25_frontend_foundation_strategy.md

SHA256 of original: 59adc55676e645b72e31a4aa1cfb26636fcd551859faa628d722607f3f4a58e1

~~~~text
# Session — 2026-07-25 · Frontend foundation strategy (paper only)

**Agent**: Claude Code (Fable 5)
**Scope**: design/planning only — no code written, no packet started, nothing committed.

## What was produced

`docs/plans/FRONTEND_FOUNDATION_v1.md` (DRAFT) — the frontend foundation
strategy the eventual P07+ implementation should follow:

- IA: one SPA, three role-shaped surfaces (`/home` resident, `/console`
  management, `/gate` guard v1.x) + `/admin` super-admin; landing by
  permission set; tenant never in the URL.
- Wireflows for the five adoption journeys (bill, complaint, booking,
  visitor+guard, announcement), mobile-first, honest about v1.0
  record-not-process payments.
- Design-system foundation: two-layer tokens (semantic CSS variables under
  Tailwind), per-tenant theming (name+logo+accent only, contrast-enforced),
  form/collection/state-machine-chip standards, empty/loading/error/404
  standards including the fail-closed caveat.
- Technical foundation: package-by-feature mirroring `my.baiti.*`, state
  boundaries (Query/Zustand/RHF/URL), generated-contract discipline,
  React-Native portability guardrails as lint rules, testing lanes,
  performance budgets carried from the blueprint.
- Phased roadmap F0–F5, every phase gated (G-RLS, G-ANEP ratification,
  packet dependencies).
- Sign-off register: D-A1…D-A7 for Anep; D-F1 (public tenant-profile
  endpoint), D-F2 (BigDecimal-as-string in the API contract — must precede
  the first frozen contract), D-F3 (no-impersonation ADR note) for Faisal.

## Basis

Read in full: blueprint 01–05, 07, P07 packet, 04_DATABASE_DESIGN,
access-control matrix (02 §8), `meeting/04_REACT_REFRESHER.md` §11,
`meeting/05_OUTCOME.md`, `docs/ai-context/01_CURRENT_STATUS.md`.

## Open items created

1. Faisal + Anep review the draft; resolutions land in a v2 and the blueprint
   decision register (`00_REPOSITORY_INVENTORY.md §5`).
2. D-F2 (money serialisation) should be decided before P05/P07 freeze the
   OpenAPI contract.
3. Ecosystem: BAiTI still lacks `.ai/manifest.json` (ai-core onboarding);
   frontend sessions meanwhile need `ai pack` output for react-ui-patterns,
   ui-accessibility, frontend-design-aesthetics.

## Explicitly NOT done

No frontend scaffold, no commits, no changes to blueprint documents, no P02/P03
work. P02 DoD remains Docker-gated as recorded in `01_CURRENT_STATUS.md`.

~~~~


## SOURCE: projects/baiti/docs/ai-context/02_SESSION_HISTORY/2026-08-23_p03_database_migrations.md

SHA256 of original: 8cd686227048101c11a59f0524ec4dca9c6a62e765f87040ae184d9273fec3bb

~~~~text
# Session — 2026-08-23 · P03 Database Migrations (V1–V28)

> **Agent / Author**: Antigravity AI · **Reviewed by**: Faisal
> **Project**: BAiTI (Multi-Tenant Condominium Management)
> **Branch**: `main`
> **Context on entry**: Completed P02 backend skeleton and schema designs in `docs/blueprint/04_DATABASE_DESIGN.md`.

## Context & Objectives
Transcribe and implement all 28 Flyway SQL database migrations in `backend/src/main/resources/db/migration/` implementing PostgreSQL 16 schema, tenant row-level security (RLS), and append-only audit protections.

## Work Accomplished (Who, When, What)
- **Author**: Antigravity AI (Reviewed manually by Faisal)
- **Date**: 23 August 2026
- **Migrations Created (V1–V28)**:
  1. `V1__baseline_extensions_and_grants.sql` — Enabled `citext` extension, configured schema permissions for `baiti_app`.
  2. `V2__tenants.sql` to `V8__refresh_tokens.sql` — Core platform tables: `tenants`, `super_admins`, `permissions`, `roles`, `roles_permissions`, `users`, `refresh_tokens`.
  3. `V9__blocks.sql` to `V15__payments.sql` — Property and finance tables: `blocks`, `units`, `residents`, `family_members`, `payment_methods`, `bills`, `payments`.
  4. `V16__complaint_categories.sql` to `V27__activity_logs.sql` — Operations and system tables: `complaint_categories`, `complaints`, `complaint_updates`, `maintenance_requests`, `facilities`, `facility_bookings`, `announcements`, `events`, `visitor_pre_registrations`, `visitors`, `notifications`, `activity_logs`.
  5. `V28__enable_rls.sql` — Enforced `ROW LEVEL SECURITY` (`FORCE`) across all 24 tenant-scoped tables with `USING/WITH CHECK (tenant_id = current_setting('app.current_tenant', true)::uuid)` policies and revoked `UPDATE, DELETE` grants on `payments` and `activity_logs`.

## Verification & Commits
- **Commits**:
  - `4e7e257` — *Feat(Database): Implement baseline extensions and core platform migrations V1-V8.*
  - `807e560` — *Feat(Database): Implement property and financial domain migrations V9-V15.*
  - `f82927c` — *Feat(Database): Implement operations migrations V16-V27 and RLS enforcement V28.*
  - `358f209` — *Docs(State): Advance module state to P03 complete in BAiTI.*

## State on Exit & Next Steps
- P03 migrations complete.
- Next step: P04 core JPA domain entities and Spring Data repositories.

~~~~


## SOURCE: projects/baiti/docs/ai-context/02_SESSION_HISTORY/2026-08-24_p04_core_domain_entities.md

SHA256 of original: 4db5fa168403ca7e1008710759f9a24698f48fc0dcae061668afbe00c69bc5f4

~~~~text
# Session — 2026-08-24 · P04 Core JPA Domain Entities & Repositories

> **Agent / Author**: Antigravity AI · **Reviewed by**: Faisal
> **Project**: BAiTI (Multi-Tenant Condominium Management)
> **Branch**: `main`
> **Context on entry**: Completed P03 Flyway migrations; ready to implement Packet 04 JPA domain layer.

## Context & Objectives
Map all 26 relational database tables to JPA entities extending `TenantAwareBaseEntity` with Hibernate 6 `@TenantId` multi-tenancy discriminator and Spring Data JPA repositories.

## Work Accomplished (Who, When, What)
- **Author**: Antigravity AI (Reviewed manually by Faisal)
- **Date**: 24 August 2026
- **Classes Authored**:
  - `my.baiti.common.TenantAwareBaseEntity` — Base mapped superclass with UUID id, `@TenantId UUID tenantId`, `@CreatedDate`, `@LastModifiedDate`, `@CreatedBy`, `@LastModifiedBy`.
  - `my.baiti.tenancy.Tenant`, `TenantRepository` — Platform-global tenant entity.
  - `my.baiti.security.SuperAdmin`, `SuperAdminRepository`, `RefreshToken`, `RefreshTokenRepository`.
  - `my.baiti.people.*` — `Permission`, `PermissionRepository`, `Role`, `RoleRepository`, `User`, `UserRepository`, `Resident`, `ResidentRepository`, `FamilyMember`, `FamilyMemberRepository`.
  - `my.baiti.property.*` — `Block`, `BlockRepository`, `Unit`, `UnitRepository`.
  - `my.baiti.finance.*` — `PaymentMethod`, `PaymentMethodRepository`, `Bill`, `BillRepository`, `Payment`, `PaymentRepository`.
  - `my.baiti.complaints.*` — `ComplaintCategory`, `ComplaintCategoryRepository`, `Complaint`, `ComplaintRepository`, `ComplaintUpdate`.
  - `my.baiti.maintenance.*` — `MaintenanceRequest`, `MaintenanceRequestRepository`.
  - `my.baiti.facilities.*` — `Facility`, `FacilityRepository`, `FacilityBooking`, `FacilityBookingRepository`.
  - `my.baiti.community.*` — `Announcement`, `AnnouncementRepository`, `Event`, `EventRepository`.
  - `my.baiti.visitors.*` — `VisitorPreRegistration`, `VisitorPreRegistrationRepository`, `Visitor`, `VisitorRepository`.
  - `my.baiti.system.*` — `Notification`, `NotificationRepository`, `ActivityLog`, `ActivityLogRepository`.
  - `my.baiti.config.JpaConfig` — `@EnableJpaAuditing` configuration.
  - `mvnw.cmd` — Fixed PowerShell wrapper to safely handle paths with single quotes (`Anep's Project (Baiti)`).

## Verification & Commits
- **Verification**: `cmd.exe /c "mvnw.cmd spotless:apply test-compile"` executed with **BUILD SUCCESS** in 11.7s (55 classes compiled, Spotless clean).
- **Commits**:
  - `9e6e22d` — *Feat(Entities): Implement core JPA domain entities and Spring Data repositories.*
  - `2b5cd7c` — *Docs(State): Advance module state to P04 complete in BAiTI.*

## State on Exit & Next Steps
- P04 JPA entities and repository layer complete and compile-verified.
- Next module: P05 Security & Tenancy wiring (JWT filter + TenantContext + `@TenantId` resolver).

~~~~


## SOURCE: projects/baiti/docs/ai-context/02_SESSION_HISTORY/2026-10-16_workspace_reorganization.md

SHA256 of original: 6fa36e931325a1471d0ce4ca25ca1e6583727505ed4ee6c61916da9252238c9c

~~~~text
# Workspace reorganization — 16 October 2026

- Authorized by the user in the Development workspace chat: reorganize first,
  then prepare a second-opinion research brief; do not remove obsolete files.
- Moved the complete repository to `projects/baiti/`; no internal source
  directories were rearranged and no source files were deleted.
- Updated the root-instruction reference in project `CLAUDE.md` for the extra
  directory level. The sibling CREAMS commit-policy reference remains valid.
- HEAD at the move was `ecb30bf0f4015aa7cff1ec01e9ee730750f6b2df` on `main`.
- Existing modified migration and untracked frontend plan were retained.
- Git location and HEAD were checked after the move. No BAiTI tests, compile,
  database, deployment, commits, or pushes were performed.
- Full move/inventory evidence is under the workspace root at
  `workspace/reorganization-2026-10-16/`.

~~~~


## SOURCE: projects/baiti/docs/ai-context/03_BUG_HISTORY/failed_attempts.md

SHA256 of original: 5607d97d187f24fcc1dfad88fd513962d92fcd22e33a120139c3af8b6a0dd949

~~~~text
# Failed Attempts

> **Last Updated**: 2026-05-10
> **Project Phase**: Pre-code (planning only)

---

No failed attempts recorded. No code exists yet.

This file is critical — it prevents future AI agents from repeating the same failed fix strategies.

## Template for Future Entries

```
## ATTEMPT-{n}: {Short title of what was tried}

- **Date**: {date}
- **Related Bug**: BUG-{n} or description
- **What Was Tried**: {specific action taken}
- **Why It Failed**: {root cause of failure}
- **Evidence**: {error message, test output, etc.}
- **Lesson Learned**: {rule to follow instead}
- **Do Not Repeat**: {explicit statement of what NOT to do}
```

~~~~


## SOURCE: projects/baiti/docs/ai-context/03_BUG_HISTORY/resolved_bugs.md

SHA256 of original: 446ca3c478c0698da917d2e280ad5b610516cec5c99deb3959bc3cacc20baccb

~~~~text
# Resolved Bugs

> **Last Updated**: 2026-05-10
> **Project Phase**: Pre-code (planning only)

---

No bugs have been resolved. No code exists yet.

This file will be populated once implementation begins.

## Template for Future Entries

```
## BUG-{n}: {Short title}

- **Reported**: {date}
- **Resolved**: {date}
- **Phase**: {SDLC phase when found}
- **Symptom**: {what was observed}
- **Root Cause**: {what actually caused it}
- **Fix**: {what was changed}
- **Files Changed**: {list}
- **Verification**: {how confirmed fixed — test name, command output, etc.}
- **Confidence**: HIGH / MEDIUM / LOW
```

~~~~


## SOURCE: projects/baiti/docs/ai-context/03_BUG_HISTORY/unresolved_bugs.md

SHA256 of original: 3bf88f3dc495d2bf60e78dd9c05096442e9e9d6fc9031a3b0bc4496c611b0e2e

~~~~text
# Unresolved Bugs

> **Last Updated**: 2026-05-10
> **Project Phase**: Pre-code (planning only)

---

No bugs are currently tracked. No code exists yet. This file will be populated once implementation begins.

## Known Pre-Implementation Risks (Not Bugs Yet — Watch For These)

The following are not bugs but are risks identified in the plan that could manifest as bugs if implementation isn't careful:

| Risk ID | Description | Watch-For Trigger | Acceptance Criteria |
|---|---|---|---|
| R11 | Cross-tenant data leak | Any query that doesn't filter by `tenant_id` at DB layer | `tenant_isolation` RLS policy on every domain table; cross-tenant test green |
| R12 | Forgotten `tenant_id` in native/raw SQL | Any `@NativeQuery` or `entityManager.createNativeQuery()` call | RLS catches at DB; code review rejects native queries without `tenant_id` |
| R13 | Partial tenant onboarding state | `POST /admin/tenants` fails mid-transaction | Full `@Transactional` boundary; idempotency on tenant slug |
| R6 | JWT refresh rotation locks users out | Refresh token rotation race condition | Extensive security tests; feature flag for rotation disable |

---

## Template for Future Entries

```
## BUG-{n}: {Short title}

- **Reported**: {date}
- **Phase**: {SDLC phase when found}
- **Symptom**: {what is observed}
- **Evidence**: {log lines, test failures, browser behavior}
- **Likely Cause**: {best current hypothesis}
- **Next Checks**: {what to look at next}
- **Files Likely Involved**: {list}
- **Acceptance Criteria**: {how to confirm fixed}
- **Attempts Made**: {list of failed fixes — link to failed_attempts.md}
```

~~~~


## SOURCE: projects/baiti/docs/ai-context/04_DATABASE_STATE/migration_status.md

SHA256 of original: b2a8c9c659c7bcc03ca9791663ab901aecc3aac7bb8a917baaf9e95f5930ebb0

~~~~text
# Database Migration Status

> **Last Updated**: 2026-05-10
> **Evidence Basis**: Planning docs only — no database exists yet

---

## Current State

**No database. No migrations. No PostgreSQL installed.**

The migration sequence is fully designed in `MyComunity_PLAN.txt` but nothing has been executed.

---

## Planned Migrations (PLANNED — not created yet)

| Version | Description | Status | Risk Notes |
|---|---|---|---|
| V1 | Extensions (uuid-ossp, pgcrypto) | PLANNED | Must run first — uuid generation depends on this |
| V2 | `tenants` table | PLANNED | Root entity — all domain tables reference this |
| V3 | `blocks` | PLANNED | Requires `tenants` |
| V4 | `units` | PLANNED | Requires `blocks`, `tenants` |
| V5 | `permissions` | PLANNED | Requires `tenants` |
| V6 | `roles` | PLANNED | Requires `tenants` |
| V7 | `roles_permissions` | PLANNED | Pivot; requires `roles`, `permissions` |
| V8 | `users` | PLANNED | Requires `roles`, `tenants`; UNIQUE(`tenant_id`, `email`) |
| V9 | `residents` | PLANNED | Requires `users`, `units`, `tenants` |
| V10 | `family_members` | PLANNED | Requires `residents`, `tenants` |
| V11 | `payment_methods` | PLANNED | Requires `tenants` |
| V12 | `bills` | PLANNED | Normalized from `billings`; requires `residents`, `tenants` |
| V13 | `payments` | PLANNED | Requires `bills`, `payment_methods`, `tenants` |
| V14 | `complaint_categories` | PLANNED | Requires `tenants` |
| V15 | `complaints` | PLANNED | Requires `residents`, `complaint_categories`, `tenants` |
| V16 | `complaint_updates` | PLANNED | Normalized from `complaints_updates`; requires `complaints`, `tenants` |
| V17 | `maintenance_requests` | PLANNED | Requires `tenants`, likely `units` |
| V18 | `facilities` | PLANNED | Requires `tenants` |
| V19 | `facility_bookings` | PLANNED | Requires `facilities`, `residents`, `tenants` |
| V20 | `announcements` | PLANNED | Requires `tenants` |
| V21 | `events` | PLANNED | Requires `tenants` |
| V22 | `visitors` | PLANNED | Requires `tenants` |
| V23 | `visitor_pre_registrations` | PLANNED | Requires `visitors`, `residents`, `tenants` |
| V24 | `notifications` | PLANNED | Requires `users`, `tenants` |
| V25 | `activity_logs` | PLANNED | Requires `users`, `tenants` |
| V26 | enable_rls | PLANNED | **CRITICAL** — RLS policy on every domain table. No domain queries safe before this runs. |
| V27 | seed_roles_permissions | PLANNED | Template roles/perms to copy per tenant on creation |
| V28 | `refresh_tokens` | PLANNED | Requires `users`, `tenants` |
| V29 | seed_dev_data | PLANNED | Two synthetic tenants (dev profile only); cross-tenant isolation test data |

---

## Pending Migrations

All 29 are pending. None have been run.

---

## Known Migration Risks

| Risk | Detail | Mitigation |
|---|---|---|
| V26 (RLS enable) must run after all domain tables | If run before tables exist, policies fail | Strict version ordering; Flyway enforces this |
| Never edit existing migration files | Flyway checksum validation will fail | Always create `V{n+1}__` for fixes |
| V29 (seed_dev_data) must be dev-profile only | Synthetic data must not reach production | Flyway `locations` config splits dev/prod seeds |
| PDF has typos — do not replicate | See plan for correction list | Source of truth is the plan, not the PDF |
| `tenant_id` missing on any table | Cross-tenant isolation broken | Review checklist: every table after V2 must have `tenant_id UUID NOT NULL REFERENCES tenants(id)` |

---

## How to Check Migration State Once Database Exists

```bash
# Via Spring Boot Actuator (after setup)
curl http://localhost:8080/actuator/flyway

# Via psql
psql -h localhost -U postgres -d mycomunity -c "SELECT version, description, installed_on, success FROM flyway_schema_history ORDER BY installed_rank;"
```

~~~~


## SOURCE: projects/baiti/docs/ai-context/04_DATABASE_STATE/schema_assumptions.md

SHA256 of original: bb6b1a0852fe46eb2ffcd7fcf242cd2de66645175252d40c509a724faa6112b3

~~~~text
# Database Schema Assumptions

> **Last Updated**: 2026-05-10
> **Evidence Basis**: `MyComunity_PLAN.txt` + `MyComunity 1.0 data model.pdf`
> **Confidence**: INFERRED from planning documents — not yet verified against actual database

---

## What the Plan Expects (From Source Documents)

### Universal Column Pattern (Every Domain Table)

Every table after `tenants` must have:
```sql
tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT
```

And for `TenantAwareBaseEntity` (the base Java entity all domain entities extend):
```sql
id          UUID PRIMARY KEY DEFAULT uuid_generate_v4()
tenant_id   UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT
created_at  TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
updated_at  TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
created_by  UUID REFERENCES users(id)
updated_by  UUID REFERENCES users(id)
```

### RLS Policy Pattern (V26 — to be applied to every domain table)

```sql
ALTER TABLE {table_name} ENABLE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON {table_name}
    USING (tenant_id = current_setting('app.current_tenant')::uuid);
```

### Composite Unique Constraints

- `users`: `UNIQUE (tenant_id, email)` — email must be unique within a tenant
- Other unique constraints TBD per domain table during migration design

### Key Enum Types

- `residents.resident_type`: `OWNER` | `TENANT`
- Additional enums TBD per domain (complaint status, payment status, etc.)

---

## Mismatches Between PDF and Plan

| Field | PDF (Original) | Plan (Corrected) | Reason |
|---|---|---|---|
| `announcements.tittle` | `tittle` | `title` | Typo in PDF |
| `events.tittle` | `tittle` | `title` | Typo in PDF |
| `events.loacation` | `loacation` | `location` | Typo in PDF |
| `notifications.messaage` | `messaage` | `message` | Typo in PDF |
| Finance table name | `billings` | `bills` | Normalized |
| Complaint updates table | `complaints_updates` | `complaint_updates` | Normalized |
| `residents.resident_type` values | "Owner/Type" | `OWNER` \| `TENANT` | Typo corrected |

**Source of truth for schema: the plan (`MyComunity_PLAN.txt`), not the PDF.**

---

## Required Validation Before Schema Changes

Before any Flyway migration is written or run:

- [ ] Does this table have `tenant_id UUID NOT NULL REFERENCES tenants(id)`?
- [ ] Does V26 (enable_rls) include a policy for this table?
- [ ] Is there a composite UNIQUE constraint that includes `tenant_id` where needed?
- [ ] Are all FK targets already created (earlier migration)?
- [ ] Are typos from the PDF corrected?
- [ ] Is the migration number strictly higher than all existing migrations?
- [ ] Is the migration file name format correct: `V{n}__{description}.sql`?

---

## Current Database State

**No database exists.** PostgreSQL not installed. No tables created. No data.

Verify by running (once Docker is running):
```bash
docker compose up -d
psql -h localhost -p 5432 -U postgres -c "\l"
```

~~~~


## SOURCE: projects/baiti/docs/ai-context/04_DATABASE_STATE/seeders_status.md

SHA256 of original: 79aaa3f8b8fbae7db12f0be57b894f4dbaa9557be1b4d06420ecd67b41488c0b

~~~~text
# Seeders / Seed Data Status

> **Last Updated**: 2026-05-10
> **Evidence Basis**: Planning docs only — no database exists yet

---

## Current State

No seed data exists. No seeder scripts have been written. No database exists.

---

## Planned Seed Strategy (From `MyComunity_PLAN.txt`)

Seeding is handled via Flyway migration files, not separate seeders. This is intentional — it keeps seed data in the same migration history and ensures dev data is version-controlled.

| Flyway File | Type | Content | Profile |
|---|---|---|---|
| `V27__seed_roles_permissions.sql` | Template seed | Default roles (Admin, Manager, Resident, Guard) + permission sets. Copied per tenant on creation. | All profiles |
| `V29__seed_dev_data.sql` | Dev seed | **Two synthetic tenants** — required for cross-tenant isolation testing. Synthetic users, units, residents. No real personal data. | Dev only |

---

## Required Seed Data (for Phase 0 dev environment to function)

Once PostgreSQL is running and migrations are applied, the following must exist for basic testing:

| Data | Table | Required By | How Created |
|---|---|---|---|
| At least 2 tenants | `tenants` | Cross-tenant isolation test | V29 seed |
| Default roles | `roles` | Auth/RBAC flow | V27 seed |
| Default permissions | `permissions` | Auth/RBAC flow | V27 seed |
| Role-permission mappings | `roles_permissions` | Auth/RBAC flow | V27 seed |
| At least 1 Admin user per tenant | `users` | Login flow | V29 seed |

---

## Known Seeder Order Issues

- V27 (seed_roles_permissions) must run AFTER V5–V7 (permissions, roles, roles_permissions tables)
- V29 (seed_dev_data) must run AFTER V27 (needs roles/permissions to exist)
- V29 must NOT run in production profile — use Flyway `locations` config to exclude
- Two tenants in V29 are required — not one — to enable cross-tenant isolation tests

---

## PDPA / Data Safety Rules

- **No real personal data in any seed file** — PDPA violation if real resident/user data is committed
- Seed data must use synthetic names, emails, and identifiers
- Suggested synthetic tenant names: `Sunway Residence` + `Damansara Heights` (or similar fictional but plausible)
- All seed emails must use `@example.com` or similar non-real domains

---

## Risks

| Risk | Impact | Mitigation |
|---|---|---|
| V29 runs in production | Real users get synthetic data mixed in | Strict Flyway profile separation |
| Only one synthetic tenant in V29 | Cross-tenant isolation test cannot run | Always seed TWO tenants |
| Real email/name in seed | PDPA violation, data exposure | Mandatory code review check |

~~~~


## SOURCE: projects/baiti/docs/ai-context/06_TESTING_EVIDENCE/browser_verification.md

SHA256 of original: ba89f71de35d6c09992a0e9b7c04cdd9eb787b30e632791950311683fb7e0d2c

~~~~text
# Browser Verification Evidence

> **Last Updated**: 2026-05-10
> **Project Phase**: Pre-code (planning only)

---

## Current State

No browser testing has been done. No frontend exists. No backend exists.

---

## Planned Critical Browser Test Flows (for when implementation begins)

These are the flows that MUST be browser-verified before each phase is considered complete:

### Phase 5 (Security + Auth) — Minimum Viable Browser Tests

| Flow | Steps | Pass Criteria |
|---|---|---|
| Login — Happy Path | Navigate to `/login`, enter valid credentials for Tenant A | JWT stored, redirect to dashboard, user name displayed |
| Login — Wrong Password | Enter invalid password | 401 returned, error message shown, no token stored |
| Login — Wrong Tenant | Enter valid credentials but wrong tenant | 401 or tenant resolution error, no cross-tenant access |
| Protected Route — Unauthenticated | Navigate to `/dashboard` without token | Redirect to `/login` |
| Protected Route — Expired Token | Wait for token expiry, access protected route | Auto-refresh OR redirect to login |
| Tenant Isolation — Critical | Login as Tenant A Admin, attempt to access Tenant B resource via API | 404 (RLS hides it), never 403 or 200 |

### Phase 8 (Core CRUD) — Minimum Viable Browser Tests

| Flow | Steps | Pass Criteria |
|---|---|---|
| Create Unit | Admin → Property → Add Unit | Unit appears in list, persisted after refresh |
| Create Resident | Admin → Residents → Add Resident | Resident linked to unit, appears in list |
| Create Bill | Manager → Finance → New Bill | Bill appears in resident's view |
| Pay Bill | Resident → My Bills → Pay | Payment recorded, bill status updated |

---

## Template for Future Entries

```
## Browser Test: {Feature} — {Date}

**Tested By**: {name or "AI agent"}
**Environment**: {dev / staging}
**Browser**: {Chrome/Firefox/Edge}
**Backend Running**: {yes/no, version}

### Flow Tested

| Step | Action | Expected | Actual | Result |
|---|---|---|---|---|

### Issues Found

{description or "None"}

### Screenshots / Evidence

{file references or "None"}
```

~~~~


## SOURCE: projects/baiti/docs/ai-context/06_TESTING_EVIDENCE/playwright_results.md

SHA256 of original: a305046022df2881b4b9aaa8f4e9e045d0dd2d18f94c4ec9ce4676eceeeab311

~~~~text
# Playwright Test Results

> **Last Updated**: 2026-05-10
> **Project Phase**: Pre-code (planning only)

---

## Current State

No Playwright tests have been written or run. Playwright is planned for post-MVP (Phase 9+).

Per the testing strategy in `MyComunity_PLAN.txt`:
- Playwright is listed for **E2E testing** (post-MVP phase)
- Backend unit/integration tests use JUnit 5 + Testcontainers
- Frontend unit tests use Vitest + RTL
- Playwright comes after the core CRUD flows are stable

---

## Planned E2E Test Scope (Post-MVP)

| Flow | Priority | Planned Phase |
|---|---|---|
| Login + protected route | Critical | Phase 5 completion |
| Create resident + create complaint | High | Phase 8 completion |
| Facility booking flow | Medium | Phase 9 |
| Visitor pre-registration | Medium | Phase 9 |
| Bill payment flow | High | Phase 8 completion |
| Cross-tenant isolation proof | Critical | Phase 5 completion |

---

## Template for Future Entries

```
## Playwright Run: {Date} — {Feature or Suite}

**Run Command**: `npx playwright test {test-file}`
**Environment**: {dev / staging}
**Total Tests**: {n}
**Passed**: {n}
**Failed**: {n}
**Skipped**: {n}

### Failures

| Test Name | Error | File | Status |
|---|---|---|---|

### Gaps (Flows Not Yet Covered)

{list}
```

~~~~


## SOURCE: projects/baiti/docs/ai-context/06_TESTING_EVIDENCE/test_commands.md

SHA256 of original: 360493e149ea2305be91a1ee0799cce1c3d10ff8e762ad28bdd2202dcda3cc92

~~~~text
# Test Commands Reference

> **Last Updated**: 2026-05-10
> **Project Phase**: Pre-code (planning only)

---

## Current State

No tests exist. No build tools installed. Commands below are planned for once the project is scaffolded.

---

## Backend Test Commands (Planned — Phase 2+)

```bash
# Run all tests (unit + integration via Testcontainers)
mvn verify

# Run only unit tests (fast)
mvn test -P unit

# Run with coverage report
mvn verify jacoco:report
# Coverage report: backend/target/site/jacoco/index.html

# Run OWASP dependency check
mvn org.owasp:dependency-check-maven:check

# Run single test class
mvn test -Dtest=ComplaintControllerTest

# Run single test method
mvn test -Dtest=ComplaintControllerTest#createComplaint_whenUnauthorized_returns403
```

**Exit Criteria**: `mvn verify` → BUILD SUCCESS, ≥70% coverage on touched files

---

## Frontend Test Commands (Planned — Phase 6+)

```bash
# Install dependencies
npm ci

# Run unit tests (Vitest)
npm run test

# Run tests with coverage
npm run test:coverage

# Type checking
npm run typecheck

# Linting
npm run lint

# Build
npm run build

# Security audit
npm audit --audit-level=high
```

**Exit Criteria**: All commands green, coverage ≥60%

---

## Database Test Commands (Planned — Phase 3+)

```bash
# Start local database
docker compose up -d

# Check Flyway migration status
mvn flyway:info

# Apply migrations
mvn flyway:migrate

# Validate migrations
mvn flyway:validate

# Check via psql
psql -h localhost -p 5432 -U postgres -d mycomunity -c "\dt"
psql -h localhost -p 5432 -U postgres -d mycomunity -c "SELECT version, description, success FROM flyway_schema_history ORDER BY installed_rank;"
```

---

## Phase Exit Verification Commands

| Phase | Command | Pass Criterion |
|---|---|---|
| Phase 0 | `java -version && mvn -v && node -v && docker ps && gh auth status` | All tools present |
| Phase 1 | `git status && git log --oneline` | Repo initialized, first commit |
| Phase 2 | `mvn verify` | BUILD SUCCESS |
| Phase 3 | `mvn verify` + `psql \dt` | All 23 tables exist, RLS on every domain table |
| Phase 5 | `mvn verify` (security tests) | Cross-tenant isolation test green |
| Phase 6 | `npm run build && npm run test` | Both green |
| Phase 7 | GitHub Actions CI | Both workflows green on test PR |

---

## Last Actual Test Run

**No tests have been run.** Project is in planning phase.

~~~~


## SOURCE: projects/baiti/docs/ai-context/08_DOC_ALIGNMENT/docs_vs_code_alignment.md

SHA256 of original: 53fba2503363d1bf0c004993497bfb7a84f4eeedb847afa7079e5f2c86fd0015

~~~~text
# Docs vs Code Alignment Matrix

> **Last Updated**: 2026-05-10
> **Evidence Basis**: File inspection of `Anep's Project/` folder + `.orchestrator/sessions/`

---

## Alignment Matrix

| Topic / Feature | Existing Docs Say | Codebase Shows | Status | Evidence | Recommended Action |
|---|---|---|---|---|---|
| **Tech stack** | Spring Boot 3 + Java 17 + Maven + PostgreSQL 16 + React 18 + TypeScript + Vite + Tailwind (from plan 2026-04-08) | No code exists | DOC AHEAD OF CODE | `MyComunity_PLAN.txt` line 6 | Begin Phase 0 (env setup) |
| **Stack decision (April 1 session)** | "Stack has NOT been decided yet" — presents Laravel/Next.js/Spring Boot as options | Plan from 2026-04-08 says Spring Boot confirmed | STALE DOC | `MYCOMUNITY_SESSION_2026-04-01.md` vs `MyComunity_PLAN.txt` | April 1 doc is superseded — archive it |
| **Multi-tenancy** | Multi-tenant from day 1, RLS + TenantContext + JWT claims (plan) | No code | DOC AHEAD OF CODE | Plan section 5.5 | Implement per plan |
| **Database schema** | 23 tables (22 PDF + tenants), typos corrected, with `tenant_id` on all domain tables | No database, no migrations | DOC AHEAD OF CODE | Plan section 2.2 + 3 | Write Flyway migrations per plan |
| **Directory name** | Plan says rename to `MyComunity` | Directory still named `Anep's Project` | DEVIATION | Filesystem inspection | Confirm with user if Anep approved rename, then rename |
| **Git repository** | Plan says `git init` in Phase 1 | No git repo | DOC AHEAD OF CODE | Filesystem (no `.git` folder) | Execute Phase 1 |
| **GitHub repo** | Plan says defer until Anep confirms location | No repo exists | DOC AHEAD OF CODE | Plan section 8, Phase 1 step 1.7 | Resolve Anep alignment first |
| **Project CLAUDE.md** | Plan lists `MyComunity/CLAUDE.md` as critical file | Does not exist | DOC AHEAD OF CODE | Plan section 12 critical files | Create in Phase 1 |
| **Flyway migrations** | Plan documents V1–V29 in detail | No migration files | DOC AHEAD OF CODE | Plan section 5.4 | Execute Phase 3 |
| **Spring Boot backend** | Plan documents full package-by-feature structure | No backend code | DOC AHEAD OF CODE | Plan section 5.3 | Execute Phase 2 |
| **React frontend** | Plan documents Vite + TanStack Query + Zustand setup | No frontend code | DOC AHEAD OF CODE | Plan section 5.6 | Execute Phase 6 |
| **CI/CD pipelines** | Plan documents GitHub Actions workflows | No workflow files | DOC AHEAD OF CODE | Plan section 7.3 | Execute Phase 7 |
| **Dev environment** | Plan states Java 8 only, no Maven/Node/Docker (as of April 8) | UNKNOWN — may have changed | UNKNOWN | No terminal evidence since plan was written | Verify by running tool version checks |
| **Anep alignment** | Meeting brief prepared for 2026-04-08 | Outcome unknown | UNKNOWN | No post-meeting record found | Ask user whether meeting occurred |
| **PDF typo corrections** | Plan documents 6 typo corrections | Not yet implemented (no schema) | DOC AHEAD OF CODE | Plan section 2.2 | Apply corrections in Flyway migrations |

---

## Summary

- **All docs-vs-code relationships**: DOC AHEAD OF CODE
- This is expected — the project is in pure planning phase
- No actual code deviations possible because no code exists
- The only true deviation is the directory name and the stale April 1 session document

---

## Note on Stale April 1 Session Document

The `.orchestrator/sessions/MYCOMUNITY_SESSION_2026-04-01.md` was written one week before the SDLC plan was finalized. It contains outdated assumptions:

1. "Stack has NOT been decided yet" — SUPERSEDED by April 8 plan
2. Suggests `laravel new MyComunity` as an option — SUPERSEDED
3. Exit criteria include "Create GitHub repo + push" — plan section 7.1.1 now says NO pushes without explicit user instruction

**Recommended action**: Move this file to `09_ARCHIVE/` or annotate it as superseded. Do not use it as an active session template.

~~~~


## SOURCE: projects/baiti/docs/ai-context/08_DOC_ALIGNMENT/documentation_inventory.md

SHA256 of original: 5fc8f132b7ad91295aa32b1cb7285fd1b02fcdf850e04e7fba8b1120a5d69818

~~~~text
# Documentation Inventory

> **Last Updated**: 2026-05-10
> **Inspected By**: AI Context Archive initialization (2026-05-10)

---

## Documents Found in This Project (`Anep's Project/`)

| Document Path | Purpose | Appears Current? | Notes |
|---|---|---|---|
| `MyComunity_PLAN.txt` | Full SDLC plan — stack, schema, architecture, CI/CD, roadmap, risks, open questions | YES | Last updated 2026-04-08. Comprehensive 527-line plan. Primary source of truth. |
| `meeting/01_MEETING_BRIEF.md` | Prep document for Anep alignment meeting (2026-04-08) | YES (historical) | Meeting-prep doc; its value is the decisions captured. Outcome of meeting is UNVERIFIED. |
| `meeting/02_STACK_RATIONALE.md` | Justification for Spring Boot + PostgreSQL + React stack | YES | Aligned with plan. Reference doc for explaining stack choices. |
| `meeting/03_SPRINGBOOT_REFRESHER.md` | Spring Boot concepts translated from Laravel perspective | YES | Reference doc — valid ongoing. Not tied to a specific implementation state. |
| `meeting/04_REACT_REFRESHER.md` | React 18 concepts and patterns | YES | Reference doc — valid ongoing. |
| `MyComunity 1.0 data model.pdf` | Original 22-table schema from Anep/source | YES (with caveats) | Contains typos (documented in plan). Plan's corrections take precedence. |

---

## Documents Found in `.orchestrator/` (Root Development Folder)

| Document Path | Purpose | Appears Current? | Notes |
|---|---|---|---|
| `.orchestrator/sessions/MYCOMUNITY_SESSION_2026-04-01.md` | Session init file for pre-stack-decision session | STALE | Created 2026-04-01, states "stack not decided yet" — superseded by 2026-04-08 plan which confirms Spring Boot stack. |
| `.orchestrator/subagents/PORTFOLIO_INIT.md` | Portfolio project context | N/A | Different project |
| `.orchestrator/subagents/CREAMS_INIT.md` | CREAMS project context | N/A | Different project |
| `CLAUDE.md` (root) | Root SOP v2.2.0 governing all projects | YES | 891 lines. No MyComunity-specific section. No AI context archive SOP. |

---

## Documents NOT Found (But Should Exist)

| Missing Document | Why Needed | Action |
|---|---|---|
| `CLAUDE.md` (project-level) | Project-specific SOP extension — plan lists this as a critical file to create | Create in Phase 1 |
| `README.md` | Project overview, setup, contribution guide | Create in Phase 1 |
| `.gitignore` | Java + Node + IDE + secrets exclusions | Create in Phase 1 |
| `.env.example` | Documented env var template | Create in Phase 1 |
| `docs/adr/0001-schema.md` | Schema decision record (PDF typo corrections) | Create in Phase 3 |
| `docs/adr/0002-auth.md` | JWT + RBAC + tenancy design record | Create in Phase 5 |
| `infra/docker-compose.yml` | Local postgres + pgadmin | Create in Phase 1 |
| `backend/pom.xml` | Maven build file | Create in Phase 2 |
| Any Flyway migration | Database schema | Create in Phase 3 |

---

## Root-Level Documentation (Sibling Projects — Context Only)

Not inspected in detail for this archive. Documented for routing awareness:

| Project | CLAUDE.md | Init File |
|---|---|---|
| CREAMS (Laravel) | `CREAMS/CLAUDE.md` | `.orchestrator/subagents/CREAMS_INIT.md` |
| RinggitSense (Python/FastAPI) | `RinggitSense/CLAUDE.md` | `.orchestrator/subagents/RINGGITSENSE_INIT.md` |
| Sen2Nal (Python/ML) | `Sen2Nal/CLAUDE.md` | `.orchestrator/subagents/SEN2NAL_INIT.md` |
| Portfolio (Spring Boot) | `Portfolio/CLAUDE.md` | `.orchestrator/subagents/PORTFOLIO_INIT.md` |
| AutoRecruit (SPFx/React) | N/A | `.orchestrator/subagents/AUTORECRUIT_INIT.md` |

~~~~


## SOURCE: projects/baiti/docs/ai-context/ENGINEERING_HANDOVER_2026-07-08.md

SHA256 of original: 43e26669d046f785dbd95aaf622917aedc5884fab8722303de73bf16f1996c6c

~~~~text
# BAiTI — Engineering Handover Package

> **Date**: 08 July 2026 · **Reason**: session context limit; execution transfers to another model
> **Audience**: the next AI model / engineer, assumed to have ZERO conversation history but full repository access.
> Everything referenced here is a committed file in this repository. Where this handover and a repository document overlap, the repository document is the authority; this handover tells you where to look and what state things are in.

---

## Section 1 — Project Overview

**BAiTI** (formerly MyComunity) is a multi-tenant SaaS condominium/community management platform: one deployment serves N communities ("tenants": condos), with tenant data isolated at three independent layers (JWT claim → Hibernate `@TenantId` filter → PostgreSQL row-level security with a forced, non-owner runtime role). Modules: tenancy, auth/RBAC, property (blocks/units), residents/family, finance (bills/payments), complaints, maintenance, facilities, community, visitors, notifications, audit.

**Stack (locked)**: Spring Boot 3.x / Java 17+ (machine has Temurin 21) / Maven · PostgreSQL 16 + RLS · Flyway · React 18 + TypeScript + Vite + Tailwind · TanStack Query + Zustand · JUnit 5 + Testcontainers · Vitest · GitHub Actions · Docker Compose.

**Engineering objective**: portfolio-grade enterprise discipline — TDD everywhere, isolation proven by a permanent CI test suite before any feature work, evidence-before-claims, structured docs.

**The whole engineering programme is written down**: `docs/blueprint/README.md` is the master index of 9 blueprint documents plus 19 executable work packets (`docs/blueprint/08_ai_packets/`). This blueprint was produced 2026-07-07 from a full audit of all prior planning material and **supersedes** the legacy plan (`MyComunity_PLAN.txt`) and the data-model PDF wherever they conflict — the corrections and the reasons are in `docs/blueprint/00_REPOSITORY_INVENTORY.md §3` (notably: an RLS owner-bypass defect, a migration-ordering defect, and eleven schema deviations registered in `04_DATABASE_DESIGN.md §9`). The 2026-05-19 audit that motivated all this is `docs/audits/PROJECT_STATE_AUDIT_2026-05-19.md`.

## Section 2 — Current Execution Status

| Level | Position |
|---|---|
| Epic | **E1 Foundation** (of E1–E7, roadmap `07_IMPLEMENTATION_ROADMAP.md §1`) |
| Milestone | Inside **M1** (M0 done) |
| Packet (module) | **P01 repo bootstrap — COMPLETE** at commit `467d574` (root commit, branch `main`) |
| Next packet | **P02 backend skeleton — NOT STARTED** (deliberately; session-pause instruction) |
| Overall v1.0 progress | Planning 100 % · implementation ~2 of 19 packets (P00, P01) |

Per-activity status for the completed span: planning ✓ · implementation ✓ (docs/infra only — zero application code exists yet, by design) · integration N/A · testing = environment verification only · documentation ✓.

## Section 3 — Completed Work

**Blueprint programme (2026-07-07, this session)** — produced the entire `docs/blueprint/` tree: `00` inventory+contradiction rulings, `01` SRS (FR/NFR IDs are stable and referenced everywhere), `02` system analysis (state machines, journeys J1–J5, role×permission matrix §8), `03` architecture (normative tenancy §6 and auth §7), `04` database design (26 relations, migrations V1–V28, deviation register §9), `05` quality attributes (STRIDE model §3), `06` testing strategy (isolation suite I-1…I-9 §5 = release gate G-RLS), `07` roadmap (milestones/gates/risks), `08` packets P00–P18. Validation: internal cross-referencing; no code to test. Accepted by user ("yes to all of the questions", 2026-07-08).

**P00 environment (2026-07-08)** — evidence in `docs/audits/PHASE0_VERIFICATION.md`. Java 21 Temurin, Node 24, git 2.54, gh authenticated (`FaisalHanafi98`). **Maven 3.9.16 installed manually** to `C:\Users\asbou\tools\apache-maven-3.9.16` (user PATH updated) because `winget install Apache.Maven` does not exist — the legacy plan was wrong about that. **Docker deferred**: Docker Desktop 4.78 is installed but the daemon would not start and launch attempts spawned no process; user said to skip it for now.

**P01 bootstrap (2026-07-08, commit `467d574`, 72 files)** — `.gitignore`/`.gitattributes` (LF forced on `*.sh` — the db-init script would otherwise break in the Linux container), `.env.example` (full env-var contract per architecture §8), `README.md`, `CLAUDE.md` + `AGENTS.md` (project agent rules), `../../standards/commit-template.txt` (commit template), `infra/docker-compose.yml` + `infra/db-init/01_roles.sh` (creates `baiti_migrator` owner + `baiti_app` NOBYPASSRLS — the two-role split RLS depends on), ADR-0001 (naming) and ADR-0002 (monolith/monorepo), full `docs/` tree, and decision records. Known gap: the compose stack is **authored but unverified** (Docker). No regressions possible (no code).

**Decisions cleared (user, 2026-07-08)** — G-ANEP cleared (`meeting/05_OUTCOME.md`); D2 = `github.com/FaisalHanafi98/baiti`, private (repo NOT yet created — pushing requires a fresh explicit instruction); D3 = Fly.io Singapore; G-NAME approved (rename pending, see Section 7); commit-message SOP adopted from CREAMS (see Section 9, rule 6).

## Section 4 — Current Module State

P01 is complete and committed; see `CURRENT_MODULE_STATE.md` (repo root) for the live snapshot. Two items remain inside P01's scope, both deliberately deferred and recorded:

1. **Compose verification** — `docker compose -f infra/docker-compose.yml up -d`, then confirm both roles: `psql -U baiti_app -d baiti -c "select current_user"` and `SELECT rolbypassrls FROM pg_roles WHERE rolname='baiti_app'` (must be `f`). Blocked by the Docker daemon.
2. **Folder rename** — `Anep's Project (Baiti)` → `baiti`; approved but the directory was locked by the running session. Command (run when no session holds the folder): `Rename-Item "C:\Users\asbou\Desktop\Work\Development\Anep's Project (Baiti)" -NewName "baiti"`. Git is unaffected by the parent-folder name.

No partial refactors, no incomplete files, working tree clean.

## Section 5 — Next Execution Steps

**Finish P01 residue** (≤ 15 min once Docker cooperates): start Docker Desktop (if it hangs: `wsl --status`, consider the 4.78→4.81 update winget offers) → `docker ps` → compose up → the two role checks above → append outputs to `docs/audits/PHASE0_VERIFICATION.md`.

**Then P02 backend skeleton** — the packet is fully specified in `docs/blueprint/08_ai_packets/PACKET_02_backend_skeleton.md`: Maven project under `backend/` (package `my.baiti`, class `BaitiApplication`), dual-datasource config (Hikari as `baiti_app`, Flyway as `baiti_migrator`), profiles, Spotless/JaCoCo/OWASP plugins, one Testcontainers health test. Exit: `./mvnw verify` green, evidence to `docs/audits/PHASE1_BACKEND_BOOTSTRAP_EVIDENCE.md`. Integration concerns: none yet (first code packet).

## Section 6 — Validation Status

| Kind | Status |
|---|---|
| Code inspection | N/A — no application code exists |
| Static analysis | N/A |
| Compilation / build | N/A (first build arrives with P02) |
| Unit / integration testing | N/A |
| Manual verification | ✓ toolchain versions (P00 evidence file); ✓ git staging hygiene (no secrets, `.memsearch/` ignored, 72-file set reviewed); ✓ commit landed and tree clean (`git status` empty, `git log` = `467d574`) |
| **Unverified** | docker-compose stack + role bootstrap script (never executed); `../../standards/commit-template.txt` template not yet set in local git config; everything downstream of P02 |

## Section 7 — Known Issues

1. **Docker Desktop 4.78 daemon does not start** (blocker for P02's Testcontainers). Diagnostics untried: WSL2 health, version update, reboot.
2. **Folder rename pending** (session file lock) — command in Section 4.
3. `.mvn` wrapper does not exist yet — P02 creates it; until then builds need the PATH-installed Maven.
4. Legacy docs contain the old name/plan by design (traceability); a reader who starts from `MyComunity_PLAN.txt` instead of the blueprint will resurrect known defects — the guard rails are in `CLAUDE.md` and `00_REPOSITORY_INVENTORY.md §2`.

## Section 8 — Backlog (discovered, intentionally deferred)

| Item | Reason deferred | Priority | Depends on |
|---|---|---|---|
| Update Docker Desktop 4.78 → 4.81 | daemon issue may be fixed by it; user paused Docker work | High (pre-P02) | user machine access |
| `git config commit.template .gitmessage` locally | local config, one-liner | Low | — |
| Per-role session policy for shared Guard devices | v1.0 keeps global refresh TTL (analysis 02 §9) | Low | P16 |
| `family_members.age` → `date_of_birth` | PDF fidelity kept for v1.0 (04 §4.4 caveat) | Low | v1.x schema change |
| Facility slots normalisation (table instead of label) | v1.0 uses slot labels (04 §4.7) | Low | P14 usage data |
| Photo attachments on complaints | StorageService lands in P10; DTO kept open (P11 note) | Medium | P10, P11 |
| Blue/green deploys | single-node stop-start accepted at v1.0 (05 §5) | Low | post-v1.0 |

## Section 9 — Next Model Instructions

You are continuing BAiTI, not restarting it. In order:

1. **Read** `CLAUDE.md` (root of this repo) — the binding rules. Then `docs/ai-context/README.md` (resume protocol) → `docs/ai-context/01_CURRENT_STATUS.md` → `CURRENT_MODULE_STATE.md` → `docs/blueprint/08_ai_packets/README.md` (executor protocol).
2. **Current objective**: clear the two P01 leftovers (Section 4), then execute packet P02 exactly as written. Do not begin P03+ in the same breath; each packet ends with evidence and user-approved commits.
3. **Constraints**: TDD (failing test first, always); schema only from `04_DATABASE_DESIGN.md`, never the PDF; the two-DB-role model is untouchable; cross-tenant responses are 404; no secrets in the repo; never edit applied Flyway migrations; BAiTI naming only.
4. **Scope discipline**: implement exactly the packet, nothing opportunistic. If a packet conflicts with reality, stop and record the deviation in the session log; do not improvise architecture.
5. **Quality bars**: `./mvnw verify` green before any done-claim, with output captured; coverage gates 70 %/60 % once CI exists; the isolation suite (from P05 onward) may never be weakened to pass a build.
6. **Git**: stage specific paths; draft the commit message in the shared workspace SOP format (template: `../../standards/commit-template.txt`; reference: `../../standards/COMMIT_MESSAGES.md`) — structured body, real "Verified that" checks, UK English, truthful review status from the shared SOP, **no Co-Authored-By AI trailers** — present it to Faisal, commit only after his approval. **Never push**; the GitHub repo does not exist yet and creating/pushing needs his explicit instruction.
7. **Session end duties**: update `docs/ai-context/01_CURRENT_STATUS.md`, add a `docs/ai-context/02_SESSION_HISTORY/` entry, refresh `CURRENT_MODULE_STATE.md`, file test evidence when tests ran.
8. **Success criteria for your first session**: Docker verified, compose roles proven, P02 DoD checklist fully evidenced, tree clean, docs updated, commits approved.

## Section 10 — Final Checklist

✓ Current architecture (Section 1 + `docs/blueprint/03`) · ✓ roadmap status (Section 2) · ✓ completed work (Section 3) · ✓ remaining work (Sections 4–5) · ✓ current module state (Section 4 + `CURRENT_MODULE_STATE.md`) · ✓ validation status (Section 6) · ✓ known issues (Section 7) · ✓ deferred improvements (Section 8) · ✓ next execution steps (Section 5) · ✓ next-model instructions (Section 9).

~~~~


## SOURCE: projects/baiti/docs/ai-context/README.md

SHA256 of original: 32cfb09fc1df2a61074cd2ad5ffc781a225c031d1bf20c6e125797c4cefd74ae

~~~~text
# AI Context Archive — MyComunity

> **Created**: 2026-05-10
> **Project**: MyComunity (condominium/community management SaaS)
> **Working Directory**: `C:\Users\User1\Desktop\Career\Development\Anep's Project` (rename pending)
> **Archive Version**: 1.0.0

---

## Purpose

This archive is the AI-readable memory system for the MyComunity project. It enables any AI coding agent — Claude Code, Codex, OpenCode, or generic — to resume development from a verified, evidence-based state without relying on stale assumptions from previous sessions.

---

## How Future AI Agents Must Use This Archive

### On Session Start (or `/resume`)

Read in this order:

1. `CLAUDE.md` (project root — if it exists; else root Development/CLAUDE.md)
2. `docs/ai-context/README.md` (this file)
3. `docs/ai-context/00_PROJECT_SOURCE_OF_TRUTH.md`
4. `docs/ai-context/01_CURRENT_STATUS.md`
5. `docs/ai-context/08_DOC_ALIGNMENT/deviation_register.md`
6. `docs/ai-context/03_BUG_HISTORY/unresolved_bugs.md`
7. `docs/ai-context/03_BUG_HISTORY/failed_attempts.md`
8. Latest file under `docs/ai-context/02_SESSION_HISTORY/`
9. Then: `git status`, `git branch`, modified/untracked files
10. Then: verify against current repository evidence

### After Reading

Output a **Resume Report** before doing any work:

```
## Resume Report

Current Goal:
Current Blocker:
Current Repo State:
Current Database State:
Docs/Code Alignment Status:
Known Deviations:
Likely Valid Deviations:
Likely Mistakes:
Files Likely Involved:
Immediate Safe Next Action:
Actions Requiring User Confirmation:
```

---

## Update Rules

Every AI agent that completes meaningful work MUST update:

1. `docs/ai-context/01_CURRENT_STATUS.md` — always
2. Add a new file to `docs/ai-context/02_SESSION_HISTORY/` — always
3. Relevant bug history files — if bugs were found or fixed
4. Relevant module status files — if a module was changed
5. Testing evidence files — if tests were run
6. `docs/ai-context/04_DATABASE_STATE/` — if migrations changed
7. `docs/ai-context/08_DOC_ALIGNMENT/` — if docs/code drift was found

---

## Status Label Definitions

| Label | Meaning |
|---|---|
| **VERIFIED** | Confirmed by direct inspection: terminal, code, database, browser |
| **UNVERIFIED** | Stated in docs or prior summaries; not yet confirmed against current evidence |
| **INFERRED** | Strongly implied by surrounding evidence, but not directly proven |
| **PLANNED** | Described in docs as future intent; not implemented |
| **ALIGNED** | Docs and code agree |
| **DOC AHEAD OF CODE** | Docs describe something not yet in the code |
| **CODE AHEAD OF DOC** | Code implements something not documented |
| **STALE DOC** | Documentation describes a past state that no longer matches reality |
| **CONFLICTING DOCS** | Two or more docs disagree with each other |
| **DEVIATION** | Code diverges from the plan; cause unknown |
| **ACCEPTED DEVIATION** | Deviation is intentional and evidence-supported |
| **POSSIBLE DEFECT** | Code likely contains a mistake |
| **SUPERSEDED** | A plan or doc was replaced by a newer one |
| **UNKNOWN** | Not enough evidence to classify |

---

## Critical Rule

**Past session summaries are context, not proof. Existing docs are intent, not proof. Current code is reality, but not always correctness.**

When docs and code diverge: classify the deviation first. Do not auto-fix without user input.

Source-of-truth hierarchy:
1. Current repository files and actual code
2. Current database state and migration status
3. Terminal command output
4. Browser/Playwright verified behavior
5. CLAUDE.md
6. Existing project docs (after alignment audit)
7. `00_PROJECT_SOURCE_OF_TRUTH.md`
8. `01_CURRENT_STATUS.md`
9. `08_DOC_ALIGNMENT/`
10. Module status files
11. Bug history files
12. Past session summaries
13. Previous AI assumptions or chat memory

~~~~


## SOURCE: projects/baiti/docs/audits/BAITI_LAUNCH_PROMPT.md

SHA256 of original: 92593c3e24b2d6951d92de77631f18d8aeb445c5ccddcb0a32de8a9ecb6305f6

~~~~text
# BAiTI — Launch Board Prompt

> **Purpose**: Copy-paste prompt for Claude Opus / Claude Code when ready to move BAiTI from planning into repo bootstrap.
> **Renamed from**: MyComunity → **BAiTI**
> **Use when**: Phase 0 (env) and Phase 1 (repo bootstrap) are about to start.

---

## The Prompt

```text
You are acting as a software delivery launch board for my BAiTI project.

Roles:
- Principal Software Architect
- Technical Product Manager
- Senior Spring Boot Engineer
- Senior React Engineer
- Database Architect
- QA Lead
- DevOps Engineer
- Security Reviewer
- AI Workflow Auditor
- Documentation Lead

Context:
BAiTI is a planned multi-tenant SaaS condominium/community management system.

According to the latest audit:
- Overall state: NOT STARTED
- Primary lifecycle category: A. New project from scratch
- Secondary lifecycle category: H. AI-assisted development project
- Hidden risk: I. session continuity / planning docs may be stale
- Planning is strong, but implementation is zero-code
- No git repo
- No backend scaffold
- No frontend scaffold
- No DB migrations
- No tests
- No CI/CD
- No root CLAUDE.md
- Dev environment is unverified
- Folder is still named `Anep's Project`
- Anep meeting outcome / frontend ownership is unconfirmed

Planned stack:
- Spring Boot 3.x
- Java 17
- Maven
- PostgreSQL 16 with Row-Level Security
- Flyway
- Spring Security + JWT
- React 18 + TypeScript + Vite
- Tailwind
- TanStack Query
- Zustand
- React Hook Form + Zod
- JUnit 5
- Testcontainers
- Vitest
- Playwright
- GitHub Actions
- Docker Compose

Planned system:
Multi-tenant SaaS community management platform with modules:
- Tenancy
- Property
- People/RBAC
- Finance
- Complaints
- Maintenance
- Facilities
- Community
- Visitors
- System notifications/logs

Your mission:
Do NOT start feature implementation yet.
Do NOT create controllers for all modules.
Do NOT generate a huge codebase.
Do NOT skip Phase 0.
Do NOT trust old planning docs without refreshing current status.

Your goal is to move BAiTI from:
  PLANNING-COMPLETE / ZERO-CODE
to:
  VERIFIED DEVELOPMENT BASELINE + SAFE REPO BOOTSTRAP

================================================================
PHASE 0 — Planning Reality Refresh
================================================================

1. Read:
   - MyComunity_PLAN.txt   (legacy filename, content still applies to BAiTI)
   - docs/ai-context/00_PROJECT_SOURCE_OF_TRUTH.md
   - docs/ai-context/01_CURRENT_STATUS.md
   - docs/ai-context/README.md
   - meeting/01_MEETING_BRIEF.md
   - meeting/02_STACK_RATIONALE.md
   - meeting/03_SPRINGBOOT_REFRESHER.md
   - meeting/04_REACT_REFRESHER.md
   - docs/ai-context/04_DATABASE_STATE/
   - docs/ai-context/06_TESTING_EVIDENCE/
   - docs/ai-context/08_DOC_ALIGNMENT/

2. Produce a short planning refresh report:

   docs/audits/CURRENT_SYSTEM_STATE.md

   It must answer:
   - Is the project still greenfield?
   - Does the planned stack still stand?
   - What assumptions are stale?
   - What decision is still missing from Anep?
   - What must be confirmed before frontend work starts?
   - What must be done before git init?
   - Confirm the project name change MyComunity → BAiTI everywhere
     (folder, repo, package root, JWT issuer, doc headers, etc.)

3. Create or update:
   - docs/ai-context/01_CURRENT_STATUS.md
   - meeting/05_OUTCOME_PENDING.md

   If Anep's meeting outcome is unknown, mark it explicitly as:
   "UNCONFIRMED — do not begin frontend implementation until resolved."

================================================================
PHASE 1 — Project-Level AI Rules
================================================================

Create a root-level CLAUDE.md.

This file must be concise and action-oriented. It must include:
- project purpose
- project name: BAiTI (formerly MyComunity)
- current state: zero-code / pre-bootstrap
- planned stack
- source-of-truth hierarchy
- non-negotiables:
  * multi-tenant isolation is mandatory
  * PostgreSQL RLS must be tested before feature work expands
  * no secrets committed
  * no direct main commits after repo setup
  * TDD required for tenancy/security
  * every claim needs command output
- allowed commands
- forbidden actions
- documentation update rules
- evidence log rules
- session handoff rules

Also create:
- AGENTS.md
- docs/ai-context/SESSION_RESUME.md
- docs/ai-context/PRE_COMPRESSION_CHECKPOINT.md
- docs/ai-context/POST_COMPRESSION_RESUME_PROMPT.md

================================================================
PHASE 2 — Environment Verification
================================================================

Before creating code, verify the local development environment.

Run on Windows PowerShell:

   java -version
   mvn -v
   node -v
   npm -v
   docker ps
   gh auth status
   git --version

Capture exact output into:

   docs/audits/PHASE0_VERIFICATION.md

If any command fails:
- stop repo bootstrap
- document the missing tool
- suggest install command using winget or official installer
- do not continue until the missing tool is fixed

Expected baseline:
- Java 17+
- Maven available
- Node 18+ or 20+
- Docker running
- Git installed
- GitHub CLI authenticated

================================================================
PHASE 3 — Naming and Repository Decision
================================================================

Before git init:

1. Confirm rename from `Anep's Project` to `baiti` (lowercase folder).
2. Decide GitHub repo name: `baiti` (recommended) or alternative.
3. Decide whether repo is personal or shared.
4. Confirm Java package root: `my.baiti` (replacing `my.comunity`).
5. Create:

   docs/adr/0001-project-repository-and-naming.md

   The ADR must include:
   - history (MyComunity → BAiTI rename)
   - current folder issue
   - chosen folder name
   - chosen repo name
   - chosen Java package root
   - reason
   - consequences (search/replace scope across existing planning docs)

================================================================
PHASE 4 — Repo Bootstrap Only
================================================================

Only proceed if Phase 2 passes.

Create the minimum repo structure:

   baiti/
     CLAUDE.md
     AGENTS.md
     README.md
     .gitignore
     .env.example
     backend/
     frontend/
     infra/
     docs/
       adr/
       audits/
       ai-context/
       architecture/
       database/
       testing/
       security/
       deployment/

Initialize git:

   git init
   git checkout -b main
   git add .
   git commit -m "chore: bootstrap BAiTI repository"

Do not push unless explicitly approved.

================================================================
PHASE 5 — Backend Skeleton Only
================================================================

Create a minimal Spring Boot backend scaffold.

Requirements:
- Java 17
- Maven
- Spring Boot 3.x
- Package root: my.baiti
- include dependencies:
  * Spring Web
  * Spring Data JPA
  * Spring Security
  * PostgreSQL driver
  * Flyway
  * Validation
  * Actuator
  * Testcontainers
  * JUnit 5

Create:
- backend/pom.xml
- main application class (my.baiti.BaitiApplication)
- application.yml
- application-dev.yml
- application-test.yml
- health endpoint via actuator
- one context-load test

Do NOT implement business modules yet.

Run:

   cd backend
   mvn test

Capture output into:

   docs/audits/PHASE1_BACKEND_BOOTSTRAP_EVIDENCE.md

================================================================
PHASE 6 — First Database Migration
================================================================

Create only the foundational migrations:
- PostgreSQL extensions, if needed
- tenants table
- minimum audit columns
- no full 23-table schema yet unless explicitly instructed

Create:

   backend/src/main/resources/db/migration/V1__extensions.sql
   backend/src/main/resources/db/migration/V2__create_tenants.sql

Create a Testcontainers test proving:
- database starts
- migration applies
- tenants table exists

Run:

   mvn test

Capture evidence.

================================================================
PHASE 7 — Tenancy / RLS Proof Before Feature Expansion
================================================================

Before implementing modules like finance, complaints, visitors, or
facilities, create a test plan for tenant isolation.

Create:
- docs/security/RLS_TEST_STRATEGY.md
- docs/testing/TENANCY_TEST_PLAN.md

Minimum proof required before feature expansion:
- tenant A cannot read tenant B data
- tenant context is required
- missing tenant context fails closed
- JWT tenant claim must map to database session variable
  or equivalent safe mechanism
- RLS cannot be bypassed by normal application queries

Do not implement all of this yet unless instructed.
Just define the test-first plan and minimal next step.

================================================================
PHASE 8 — Final Output
================================================================

At the end, produce:

1. Current state after your work
2. What was created
3. What was verified
4. Exact command outputs captured
5. What is still unverified
6. Whether the project can now proceed to:
   - backend scaffolding
   - tenancy implementation
   - frontend scaffolding
   - module development
7. Top 5 risks
8. Next recommended prompt for the following session

================================================================
Hard rules
================================================================

- Do not implement full modules.
- Do not skip environment verification.
- Do not create fake test evidence.
- Do not push to GitHub without explicit approval.
- Do not begin frontend implementation until Anep / frontend
  ownership is confirmed.
- Do not implement finance / complaints / facilities before
  tenancy and RLS are proven.
- Prefer one verified scaffold over a large unverified generated
  codebase.
- Treat every occurrence of "MyComunity" in legacy docs as a
  rename target → BAiTI. Do not silently keep the old name in
  any new file.
```

---

## Rename Cheat Sheet (MyComunity → BAiTI)

| Old | New |
|---|---|
| Project name | MyComunity | BAiTI |
| Folder | `Anep's Project` / `mycomunity` | `baiti` |
| Java package root | `my.comunity` | `my.baiti` |
| GitHub repo | `mycomunity` | `baiti` |
| Application class | `MyComunityApplication` | `BaitiApplication` |
| Production subdomain pattern | `condoA.mycomunity.app` | `condoA.baiti.app` (TBD) |
| Doc headers | "MyComunity — …" | "BAiTI — …" |
| Plan file | `MyComunity_PLAN.txt` (keep as legacy, reference only) | New canonical plan: `docs/plans/BAITI_PLAN.md` |

> Note: `MyComunity_PLAN.txt`, `MyComunity 1.0 data model.pdf`, and the existing `docs/ai-context/` files keep their filenames for traceability — but any NEW file created from Phase 1 onward uses BAiTI naming. The planning-refresh report in Phase 0 should record this rename as a formal decision.

~~~~


## SOURCE: projects/baiti/docs/audits/PHASE0_VERIFICATION.md

SHA256 of original: 24a281e7b8492b93437218ad6dd2d10a2716690bf28c0b6cfedebe88fe8866e1

~~~~text
# BAiTI — Phase 0 Environment Verification (Packet P00)

> **Run**: 2026-07-07, Windows 11, Git Bash + PowerShell
> **Verdict**: PASS with one deferral — Docker daemon startup deferred by user (Docker Desktop unresponsive today). Docker is first *required* at P02 (Testcontainers); P01 authoring proceeds, its compose verification is deferred with it.

## Captured outputs (verbatim)

```
=== java ===
openjdk version "21.0.11" 2026-04-21 LTS
OpenJDK Runtime Environment Temurin-21.0.11+10 (build 21.0.11+10-LTS)
=== mvn ===  (after install, see below)
Apache Maven 3.9.16 (2bdd9fddda4b155ebf8000e807eb73fd829a51d5)
Maven home: C:\Users\asbou\tools\apache-maven-3.9.16
Java version: 21.0.11, vendor: Eclipse Adoptium
=== node ===
v24.18.0
=== npm ===
11.16.0
=== docker ===
failed to connect to the docker API at npipe:////./pipe/dockerDesktopLinuxEngine
=== git ===
git version 2.54.0.windows.1
=== gh ===
✓ Logged in to github.com account FaisalHanafi98 (keyring)
  Token scopes: 'gist', 'read:org', 'repo', 'workflow'
```

## Requirement vs reality

| Tool | Required | Found | Status |
|---|---|---|---|
| Java | 17+ | **Temurin 21.0.11 LTS** | ✓ (exceeds; Spring Boot 3.x supports 21 — note: plan expected Corretto 17, Temurin 21 is present instead; fine) |
| Maven | 3.9+ | **3.9.16** — installed this session | ✓ |
| Node | 18+ | v24.18.0 | ✓ |
| npm | — | 11.16.0 | ✓ |
| Docker | daemon running | Docker Desktop **4.78.0 installed**, daemon not responding; `Start-Process` and startup attempts produced no process | ⚠ **DEFERRED (user decision 2026-07-07)** |
| git | any | 2.54.0 | ✓ |
| gh | authenticated | FaisalHanafi98, repo+workflow scopes | ✓ |

## Install actions taken

1. **Maven**: `winget install Apache.Maven` FAILED — the package does not exist in winget (the 2026-04-08 plan's assumption was wrong; correction for future docs). Manual install instead: downloaded `apache-maven-3.9.16-bin.zip` from `https://dlcdn.apache.org/maven/maven-3/3.9.16/binaries/`, extracted to `C:\Users\asbou\tools\apache-maven-3.9.16`, appended `…\bin` to the **user** PATH (persisted). Verified: output above.
2. **Docker**: launch attempts (Docker Desktop.exe via Start-Process, twice) spawned no process; further attempts stopped at user request.

## Outstanding before P02

- [ ] Docker Desktop starts and `docker ps` succeeds (try: launch from Start Menu; if it hangs, check WSL2 health `wsl --status`, or Settings → "Use the WSL 2 based engine"; consider updating 4.78 → 4.81 which winget lists as available).
- [ ] Then: `docker compose up -d` in `infra/` and the P01 role-verification queries (see `infra/db-init/`).

## Java note for sibling projects

Temurin 21 is the machine default (`java -version`). If any sibling project needs Java 8, set a per-project `JAVA_HOME` there; BAiTI itself targets 17+ bytecode (`maven.compiler.release=17`) and runs fine on 21.

~~~~


## SOURCE: projects/baiti/docs/audits/PHASE1_BACKEND_BOOTSTRAP_EVIDENCE.md

SHA256 of original: e0878e568cf884b759b1b82275e86d4f5bc972ed483decf0819e60758a775a2f

~~~~text
# P02 — Backend Skeleton Bootstrap Evidence

> **Packet**: P02 (backend skeleton) — `docs/blueprint/08_ai_packets/PACKET_02_backend_skeleton.md`
> **Date**: 2026-07-08
> **Agent**: OpenCode (glm-5.2)
> **Status**: **AUTHORED — partial verification.** Docker daemon is unavailable on the dev machine
> (installation problem; user deferred 2026-07-08). All Docker-gated verification is therefore
> pending. Non-Docker verification (POM resolution, Spotless, compilation) is GREEN.

---

## 1. Files created (P02 scope)

```
backend/
├── pom.xml
├── mvnw, mvnw.cmd
├── .mvn/wrapper/maven-wrapper.properties   (Maven 3.9.9, only-script distribution)
├── src/main/java/my/baiti/BaitiApplication.java
├── src/main/java/my/baiti/config/DataSourceConfig.java     (dual-role: baiti_app pool + Flyway migrator)
├── src/main/java/my/baiti/config/SecurityConfig.java       (/actuator/health permitAll; P05 replaces)
├── src/main/java/my/baiti/config/StartupDiagnostics.java   (logs current_user at boot — DoD support)
├── src/main/resources/application.yml        (base: ddl-auto validate, flyway, actuator health/info)
├── src/main/resources/application-dev.yml     (dev defaults + optional .env import)
├── src/main/resources/application-test.yml    (structural; IT supplies connection props)
├── src/main/resources/application-prod.yml    (NO secret defaults — missing env = startup fail)
├── src/main/resources/db/migration/.gitkeep   (Flyway empty-location placeholder until P03)
└── src/test/java/my/baiti/HealthIT.java       (singleton PG16 container, dual-role, health UP)
```

### Files added beyond the packet's explicit list (justified)
- `SecurityConfig.java` — required to achieve the packet's stated behaviour ("everything except
  `/actuator/health` 401s"). Without it, Spring Security's default secures health too (401). Marked
  `// P05 locks this down`.
- `StartupDiagnostics.java` — supports the DoD "the log line proves the runtime pool user is
  `baiti_app`". Emits one DEBUG line at boot with `SELECT current_user` + the tenant GUC.

## 2. Dependency & plugin manifest (pom.xml)

- **Parent**: spring-boot-starter-parent 3.3.5 · **Java**: 17 (runs on Temurin 21).
- **Starters**: web, validation, actuator, security, data-jpa.
- **Migrations**: flyway-core + flyway-database-postgresql; postgresql driver (runtime).
- **API/docs**: springdoc-openapi-starter-webmvc-ui 2.6.0.
- **Observability**: micrometer-registry-prometheus.
- **Lombok** (optional/provided).
- **Test**: spring-boot-starter-test, spring-security-test, testcontainers (junit-jupiter, postgresql),
  archunit-junit5 1.3.0.
- **Deferred**: bucket4j → P05 (auth/rate-limit module), per packet "may defer to P05".
- **Plugins**: spring-boot-maven-plugin (repackage); surefire (excludes `*IT`) + failsafe (includes
  `*IT`, bound to integration-test/verify); spotless-maven-plugin 2.43.0 (google-java-format 1.21.0,
  bound to `validate`); jacoco 0.8.12 (prepare-agent + report; 70 % changed-line rule deferred to P06
  CI); owasp dependency-check 10.0.4 in `ci` profile (failBuildOnCVSS=7).

## 3. Dual-datasource design (ED-4 / 03_ARCHITECTURE §6.2)

- **App pool** (`baiti_app`, NOBYPASSRLS): explicit `@Primary` HikariCP `DataSource` bean in
  `DataSourceConfig`, built from `spring.datasource.*` so P05 can wrap it with
  `TenantAwareDataSource`. RLS binds here.
- **Flyway** (`baiti_migrator`, schema owner): NOT a bean — Spring Boot's Flyway auto-config creates a
  dedicated connection from `spring.flyway.url/user/password` (set in every profile YAML). When
  `spring.flyway.url` is present, Flyway ignores the primary DataSource and uses the migrator
  credentials directly. Owner is exempt from RLS — the two roles must never collapse.
- `jpa.hibernate.ddl-auto: validate` in **all** profiles. `flyway.fail-on-missing-locations: false`
  until P03 (no migrations yet). Prod profile carries **no** secret defaults.

## 4. Verification — VERIFIED this session (no Docker needed)

| Check | Command | Result |
|---|---|---|
| Maven / Java toolchain | `mvn -v` | Apache Maven 3.9.16, Java 21.0.11 (Eclipse Adoptium) — VERIFIED |
| POM resolves (parent + all deps/plugins from Central) | `mvn test-compile` (first run) | deps downloaded, no resolution errors — VERIFIED |
| Spotless (google-java-format) check | `mvn test-compile` → `spotless:2.43.0:check` | "5 files clean — 0 needs changes" — VERIFIED |
| Main sources compile (4 classes) | `mvn test-compile` | `target/classes/my/baiti/{BaitiApplication,config/*}.class` produced — VERIFIED |
| Test sources compile (HealthIT) | `mvn test-compile` | `target/test-classes/my/baiti/HealthIT.class` produced — VERIFIED |
| Resources on classpath | build output | `application*.yml` + `db/migration/.gitkeep` copied to `target/classes` — VERIFIED |
| Final status | `mvn test-compile` | `BUILD SUCCESS` — VERIFIED |

Captured command output:
```
[INFO] --- spotless:2.43.0:check (default) @ baiti-backend ---
[INFO] Spotless.Java is keeping 5 files clean - 0 needs changes ...
[INFO] Compiling 4 source files with javac [debug parameters release 17] to target\classes
[INFO] BUILD SUCCESS
```

## 5. Verification — UNVERIFIED (blocked on Docker daemon)

These P02 DoD items require the Docker daemon, which is currently unavailable. They remain open and
must be closed before P02 is declared done. **Run once Docker is fixed:**

| # | DoD item | Command to run | Expected |
|---|---|---|---|
| U1 | HealthIT green (Testcontainers PG16) | `./mvnw verify` (or `./mvnw -Dtest=HealthIT failsafe:integration-test`) | context loads + `GET /actuator/health` = 200 UP; proves dual-role wiring boots |
| U2 | App boots on :8080, health UP, pool user = baiti_app | start Docker → `docker compose -f infra/docker-compose.yml up -d` → `./mvnw spring-boot:run -Dspring-boot.run.profiles=dev` → `curl localhost:8080/actuator/health` | 200 UP; DEBUG log line "pool current_user=baiti_app" |
| U3 | Compose role checks (P01 residue) | `docker exec baiti-db psql -U postgres -d baiti -c "SELECT rolname, rolbypassrls FROM pg_roles WHERE rolname IN ('baiti_app','baiti_migrator');"` | `baiti_app` rolbypassrls = `f`; `baiti_migrator` = owner |
| U4 | Spotless/JaCoCo under full verify | `./mvnw verify` | BUILD SUCCESS; JaCoCo report generated (threshold rule lands in P06) |

## 6. TDD note

The "failing test first → watch it pass" cycle for `HealthIT` could not be observed because the test
requires a running PostgreSQL container (Docker). The test was written against the packet spec and is
compiled, but it has **not been executed**. This is recorded as an accepted, Docker-driven deferral —
not a skipped quality step. The first `./mvnw verify` once Docker is available is the real
failing→passing observation point.

## 7. Decision: bucket4j deferred to P05

Per the packet ("bucket4j may defer to P05"), the rate-limiting library is not on the P02 classpath.
It lands with the auth module (P05b), which is its sole consumer. Recorded here for traceability.

~~~~


## SOURCE: projects/baiti/docs/audits/PROJECT_STATE_AUDIT_2026-05-19.md

SHA256 of original: 11e726707bb34dac7c59c82126b347ff5f26722e27630c6d1b08eb2f898532ad

~~~~text
# MyComunity — Project State Audit

> **Audit Date**: 2026-05-19
> **Auditor**: AI delivery review board (Architect, PM, Engineer, QA, DevOps, Security, AI-Workflow, Docs)
> **Scope**: Where is this project actually sitting today, per the practical software-documentation framework
> **Evidence basis**: Direct inspection of `Anep's Project/` folder (no git repo, no code)

---

## 1. Executive Progress Verdict

| Question | Answer |
|---|---|
| Overall system state | Planning-complete, zero-code. Comprehensive SDLC plan and architecture documented; no repo scaffold, no source files, no DB, no tests. |
| Primary lifecycle category | **A — New project from scratch** |
| Secondary lifecycle category | **H — AI-assisted development project needing agent rules** |
| Hidden risk category | **I — Session continuity (planning docs ~13 months old)** |
| Delivery confidence | HIGH for planning artifacts; ZERO for execution artifacts |
| Ready for coding continuation? | **No** — Phase 0 (env) and Phase 1 (repo bootstrap) not verified/done |
| Ready for UAT? | **No** |
| Ready for production? | **No** |
| Biggest blocker | Dev environment status unknown (Java 17, Maven, Node, Docker, gh CLI not verified). No `git init`. |
| Biggest uncertainty | Outcome of 2026-04-08 Anep stack-alignment meeting — repo location, directory rename, and frontend ownership unconfirmed. |
| Highest-leverage next doc | Project-root `CLAUDE.md` + refreshed `01_CURRENT_STATUS.md` + Phase 0 verification log |

**Status label: `NOT STARTED`** (planning artifacts present; implementation not started).

---

## 2. Project-State Classification Matrix

| Category | Match | Evidence | Missing evidence | Risk | Next doc |
|---|---|---|---|---|---|
| A. New project from scratch | **Yes** | Folder contains only `.pdf`, `MyComunity_PLAN.txt`, `meeting/`, `docs/ai-context/`. No `src/`, `pom.xml`, `package.json`. | n/a | Low | Repo bootstrap checklist |
| B. Ongoing partial implementation | No | No code | — | — | — |
| C. Existing unclear/unstable codebase | No | No code | — | — | — |
| D. Preparing for UAT/demo | No | No deployable system | — | — | — |
| E. Preparing for production | No | No deployable system | — | — | — |
| F. Production under maintenance | No | Nothing in prod | — | — | — |
| G. Legacy / brownfield refactor | No | Greenfield | — | — | — |
| H. AI-assisted development | **Yes** | `docs/ai-context/` archive with SoT, status, bug-history, DB-state, testing-evidence, doc-alignment | No project-root `CLAUDE.md`; no `AGENTS.md`; no verification-before-completion file | Medium | `CLAUDE.md` at project root |
| I. Session continuity / context loss | **Partial** | AI-context archive is the continuity mechanism (last updated 2026-05-10) | No explicit resume prompt; no pre-compression checkpoint | Medium | `SESSION_RESUME.md` |

**Primary: A | Secondary: H | Hidden risk: I**

---

## 3. Current System State Report

### Project Identity
- **Name**: MyComunity (folder still `Anep's Project` — rename pending)
- **Purpose**: Multi-tenant SaaS condominium / community management (one deployment → N tenants, fully isolated)
- **Tech stack (planned, not built)**: Spring Boot 3.x / Java 17 / Maven · PostgreSQL 16 + RLS · Flyway · Spring Security + JWT · React 18 + TS + Vite · Tailwind · TanStack Query · Zustand · React Hook Form + Zod · JUnit 5 + Testcontainers · Vitest · Playwright · GitHub Actions · Docker Compose
- **Runtime env**: Local dev on Windows 11; deployment target deferred to Phase 11
- **Planned modules (23 tables)**: Tenancy · Property · People/RBAC · Finance · Complaints · Maintenance · Facilities · Community · Visitors · System
- **Deployment target**: Not decided

### What Exists
- `MyComunity 1.0 data model.pdf` — 22-table source schema
- `MyComunity_PLAN.txt` — 527-line SDLC plan
- `meeting/01_MEETING_BRIEF.md`, `02_STACK_RATIONALE.md`, `03_SPRINGBOOT_REFRESHER.md`, `04_REACT_REFRESHER.md`
- `docs/ai-context/` archive:
  - `README.md`, `00_PROJECT_SOURCE_OF_TRUTH.md`, `01_CURRENT_STATUS.md`
  - `03_BUG_HISTORY/` (failed_attempts, resolved_bugs, unresolved_bugs)
  - `04_DATABASE_STATE/` (migration_status, schema_assumptions, seeders_status)
  - `06_TESTING_EVIDENCE/` (browser_verification, playwright_results, test_commands)
  - `08_DOC_ALIGNMENT/` (docs_vs_code_alignment, documentation_inventory)
- `.memsearch/` (tooling)

**Not present**: any backend or frontend code, `pom.xml`, `package.json`, Dockerfiles, docker-compose, `.gitignore`, `.env.example`, `README.md`, root `CLAUDE.md`, any Flyway migration, any test, any CI workflow, any `.git/` directory.

### What Appears Complete (planning only)
| Item | Evidence |
|---|---|
| SDLC plan | `MyComunity_PLAN.txt` (~527 lines) |
| Data model analysis + typo corrections | `00_PROJECT_SOURCE_OF_TRUTH.md` lines 119–126 |
| Stack decision | SoT lines 18–38 (VERIFIED 2026-04-08) |
| Multi-tenancy strategy (JWT → ThreadLocal → RLS) | SoT lines 92–103 |
| Flyway migration sequence V1–V29 | SoT lines 128–145 |
| AI-context scaffolding | `docs/ai-context/` tree |

### What Is Partial
- **AI instruction framework**
  - Evidence: `docs/ai-context/` archive
  - Missing: Root `CLAUDE.md`, `README.md`, `AGENTS.md`, explicit anti-hallucination + resume-prompt files
  - Risk: Medium — agents may drift without top-level instruction file
  - Next: Create project-root `CLAUDE.md` summarising SoT
- **Anep frontend alignment**
  - Evidence: `meeting/` prep docs
  - Missing: Recorded meeting outcome, frontend ownership decision
  - Risk: High — frontend stack assumptions may be invalid
  - Next: Confirm meeting outcome with user

### What Is Broken
None confirmed. No code to break.

### What Is Unknown
- Whether Phase 0 dev tooling is installed (`java`, `mvn`, `node`, `docker`, `gh`)
- Outcome of 2026-04-08 Anep meeting
- Final GitHub repo location (personal vs shared org)
- Whether planning docs still reflect current intent

---

## 4. Documentation Gap Analysis

| Document | Exists? | Location | Quality | Missing | Priority | Why it matters |
|---|---|---|---|---|---|---|
| PRD | Partial | `MyComunity_PLAN.txt` | SDLC strong, PRD-light | Personas, journeys, acceptance criteria | High | Anchors AI scope |
| Scope & non-goals | Partial | In plan | Inferred | Explicit non-goals list | Medium | Prevents scope creep |
| User stories | No | — | — | All | High before Phase 8 | Drives TDD |
| Acceptance criteria | No | — | — | All | High before Phase 8 | Verification rules |
| Backlog | No | — | — | All | Medium | Sequencing |
| Technical Design Doc | Partial | Plan + SoT | Strong on data + tenancy | Service contracts, sequence diagrams | High | AI implementation guidance |
| Architecture overview | Yes | SoT, plan | Good | Diagram | Medium | Onboarding |
| ADRs | No | — | — | All (stack, RLS, JWT) | Medium | Future-self memory |
| API contract / OpenAPI | No | Planned | — | All endpoints | High at Phase 2 | Type generation |
| DB schema docs | Partial | SoT + `04_DATABASE_STATE/` | Tables listed | DDL, FK map, indices | High at Phase 3 | Migrations |
| ERD | Partial | PDF | Visual exists | Post-correction version | Medium | — |
| Env var inventory | No | — | — | All | High at Phase 1 | `.env.example` |
| Integration map | No | — | — | All | Low (no externals) | — |
| Repo structure guide | Yes (planned) | SoT lines 40–71 | Good | Repo doesn't exist | High at Phase 1 | — |
| Coding standards | Partial | Plan, SoT lines 73–80 | Conventions listed | Lint configs | Medium | — |
| Known issues / debt | No | `03_BUG_HISTORY/` placeholders | — | — | Low (no code) | — |
| Test strategy | Partial | SoT lines 155–160 | Targets stated | Test pyramid policy | High at Phase 2 | — |
| Unit/integration/E2E evidence | No | `06_TESTING_EVIDENCE/` placeholders | — | All | Blocking for UAT | — |
| UAT plan | No | — | — | All | Required pre-UAT | — |
| Deployment guide | No | — | — | All | Required pre-prod | — |
| Production readiness checklist | No | — | — | All | Required pre-prod | — |
| Rollback plan | No | — | — | All | Required pre-prod | — |
| CI/CD docs | Partial | Plan | Design only | Actual workflows | High at Phase 7 | — |
| Monitoring/logging | No | — | — | All | Phase 10 | — |
| Backup/restore | No | — | — | All | Phase 11 | — |
| Runbook | No | — | — | All | Post-deploy | — |
| Access control matrix | Partial | Roles in SoT | Roles only | Role × permission grid | High at Phase 5 | — |
| Threat model | Partial | Plan (13 risks) | Listed | STRIDE pass | Medium | — |
| Secrets management | Partial | "no secrets in commits" | Rule only | Vault strategy | High at Phase 7 | — |
| Sensitive data inventory | No | — | — | All | Required pre-prod | — |
| Audit log requirements | Partial | `activity_logs` table planned | Schema only | Retention, scope | Medium | — |
| **CLAUDE.md / AGENTS.md (project)** | **No** | Repo-wide one exists upstream | n/a | Project-specific instructions | **Critical** | First doc to create |
| Session handoff | Partial | `01_CURRENT_STATUS.md` | Acts as handoff | Explicit resume prompt | Medium | — |
| Pre-compression checkpoint | No | — | — | All | Medium | — |
| Post-compression resume prompt | No | — | — | All | Medium | — |
| AI context index | Partial | `docs/ai-context/README.md` | — | — | Medium | — |
| Verification-before-completion | No (project) | Global skill exists | — | Project-specific evidence log policy | High | — |
| Test evidence protocol | Partial | `06_TESTING_EVIDENCE/` empty | — | Schema for entries | Medium | — |

---

## 5. Feature / Module Progress Map

All implementation columns are **Not started**.

| Module | Purpose | Impl | Backend | Frontend | DB | Tests | Docs | UAT | Prod | Blocker | Next action |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Tenancy (tenants, RLS) | Multi-tenant isolation | Not started | — | — | — | — | Planned | — | — | Phase 0 env | Phase 0 verify |
| Property (blocks, units) | Spatial hierarchy | Not started | — | — | — | — | Planned | — | — | Same | — |
| People/RBAC | Auth & ACL | Not started | — | — | — | — | Planned | — | — | Same | — |
| Auth (JWT + refresh) | Login/session | Not started | — | — | — | — | Designed | — | — | Same | — |
| Finance (bills, payments) | Billing | Not started | — | — | — | — | Planned | — | — | Same | — |
| Complaints | Resident complaints | Not started | — | — | — | — | Planned | — | — | Same | — |
| Maintenance requests | Work orders | Not started | — | — | — | — | Planned | — | — | Same | — |
| Facilities + bookings | Reservations | Not started | — | — | — | — | Planned | — | — | Same | — |
| Community (announcements, events) | Comms | Not started | — | — | — | — | Planned | — | — | Same | — |
| Visitors + pre-reg | Guardhouse | Not started | — | — | — | — | Planned | — | — | Same | — |
| System (notifications, logs, refresh tokens) | Cross-cutting | Not started | — | — | — | — | Planned | — | — | Same | — |
| Frontend shell | UI baseline | Not started | — | — | — | — | Planned | — | — | Phase 6 | — |
| CI/CD | Build & verify | Not started | — | — | — | — | Designed | — | — | Phase 7 | — |
| Deployment | Run prod | Not started | — | — | — | — | Deferred | — | — | Target undecided | — |

---

## 6. Risk Register

| ID | Risk | Category | Sev | Likelihood | Evidence | Impact | Mitigation | Owner | Doc update |
|---|---|---|---|---|---|---|---|---|---|
| R1 | Planning docs stale (last meaningful update 2026-04-08) | Product | Med | Med | Plan + SoT dates | Decisions may no longer reflect intent | Confirm with user before scaffolding | Faisal | Refresh `01_CURRENT_STATUS.md` |
| R2 | Anep meeting outcome unrecorded → frontend stack/ownership unclear | Product | High | Med | SoT line 180 | React stack may be unilateral | Get meeting outcome before any FE code | Faisal | Meeting-outcome doc |
| R3 | Dev environment unverified | DevOps | High | High | Status doc lines 20–32 | Cannot start Phase 1 | Run verification commands, log output | Faisal | Phase 0 evidence log |
| R4 | No project-root `CLAUDE.md` → AI may diverge | AI-context | High | High | Directory listing | Hallucinated implementation choices | Create `CLAUDE.md` summarising SoT | Faisal | New file |
| R5 | Directory still `Anep's Project` | Architecture | Low | High | Folder name | Path-coupling later | Decide + rename before `git init` | Faisal | — |
| R6 | No git repo initialised | DevOps | Med | Cert. | Env meta `is_git_repo:false` | No version history when coding starts | `git init` after rename | Faisal | — |
| R7 | RLS strategy untested anywhere | Security | High | n/a | Plan only | Cross-tenant leak | First Testcontainers test = cross-tenant denial | Faisal | Test strategy |
| R8 | PDF typos may be replicated if migrations written from PDF | Data | Med | Med | SoT lines 119–126 | Schema bugs | Use plan as DDL source, not PDF | Faisal | Migration rule |
| R9 | No `.env.example` policy → secret leak risk | Security | Med | Med | No `.env.example` | Credential commit | Pre-commit hook + `.env.example` in Phase 1 | Faisal | — |
| R10 | Repo location undecided | Product | Low | Med | SoT line 181 | Migration churn | Decide before push | Faisal | ADR |

---

## 7. Test & Verification Reality Check

- **Tests present?** No.
- **Types?** None.
- **Runnable?** No — no project, no build tooling verified.
- **Planned commands**: `mvn test` (backend), `npm test` / `vitest` (frontend) — neither executable today.
- **Recent passing output?** None. `06_TESTING_EVIDENCE/` contains placeholders only.
- **Aligned with critical flows?** N/A.
- **Not covered**: Everything.
- **Manual smoke tests needed (when code exists)**: login · tenant resolution by header · cross-tenant read denial · residents listing.
- **UAT tests needed**: Per role × per module CRUD; cross-tenant isolation; billing lifecycle; visitor pre-registration.
- **Evidence required before readiness claims**: Testcontainers test proving `tenant_A` cannot read `tenant_B` · JaCoCo ≥70% backend · Vitest ≥60% frontend · CI green on a PR.

> **No test evidence was found. The system cannot be treated as verified.**

---

## 8. AI-Readiness Assessment

| Check | Result |
|---|---|
| Project-level `CLAUDE.md` / `AGENTS.md`? | **No** at project root |
| Defines stack/commands/rules/forbidden? | Partially — in SoT + status, not in agent-instruction file |
| Docs fit context? | Yes — all <10 KB |
| Handoff file? | `01_CURRENT_STATUS.md` |
| Source-of-truth hierarchy? | Yes — root SOP + `00_PROJECT_SOURCE_OF_TRUTH.md` |
| Anti-hallucination rules? | Implicit (root SOP); not project-local |
| Verification-before-completion? | Global skill; not localised |
| Test evidence log? | Folder exists, empty |
| Stale docs marked? | Yes — old session explicitly labelled STALE |

**AI-readiness score: 3 / 5 (good).** Strong context archive and clear conventions. Missing only a project-root `CLAUDE.md` and an explicit resume prompt. Unusually mature for a pre-code project — materially de-risks AI continuation.

---

## 9. Recommended Next Documentation Stack

### Must create before coding continues
1. **Project-root `CLAUDE.md`** — stack, commands, non-negotiables (multi-tenant + RLS, TDD, no auto-push), folder map, SoT pointer
2. **`docs/audits/CURRENT_SYSTEM_STATE.md`** — single canonical state snapshot (this doc can seed it)
3. **Phase 0 verification log** — actual `java -version`, `mvn -v`, `node -v`, `docker ps`, `gh auth status` output
4. **Anep meeting outcome note** — even one paragraph: frontend owner + stack confirmation

### Must create before UAT
5. User stories + acceptance criteria per module
6. API contract (OpenAPI) — drives FE types
7. Access control matrix (role × permission)
8. UAT test plan + evidence template

### Must create before production
9. Deployment guide + production readiness checklist + rollback plan
10. Monitoring/logging plan, backup/restore plan, runbook
11. Threat model (STRIDE) + secrets management ADR + sensitive data inventory

### Can wait
- ADRs for stack (backfill in Phase 1)
- Maintenance runbook (post-prod)

### Do not waste time on yet
- Mobile strategy doc, i18n plan, multi-currency design (all deferred per SoT)

---

## 10. 7-Day Recovery / Continuation Plan

### Day 1 — Reality audit & source-of-truth refresh
- **Goal**: Confirm planning docs still reflect intent
- **Tasks**: Re-read `MyComunity_PLAN.txt` with user; reconcile with `00_PROJECT_SOURCE_OF_TRUTH.md`; record Anep meeting outcome
- **Files**: `01_CURRENT_STATUS.md` (updated), `meeting/05_OUTCOME.md` (new)
- **Evidence**: User confirmation captured in updated status doc
- **Exit**: SoT re-verified with today's date

### Day 2 — Environment verification (Phase 0)
- **Goal**: Phase 0 done with evidence
- **Tasks**: Run `java -version`, `mvn -v`, `node -v`, `docker ps`, `gh auth status`; install gaps via winget
- **Files**: `docs/audits/PHASE0_VERIFICATION.md` with raw output
- **Evidence**: Pasted CLI output
- **Exit**: All five commands return expected versions

### Day 3 — Repo bootstrap (Phase 1)
- **Goal**: A real git repo with skeleton
- **Tasks**: Rename directory; `git init`; create `.gitignore`, `.env.example`, `README.md`, root `CLAUDE.md`, `docs/{specs,plans,adr}/`; initial commit; push to decided GitHub location
- **Evidence**: `git log --oneline` + `gh repo view` output
- **Exit**: PR-only branch protection set on `main` and `dev`

### Day 4 — Backend skeleton + first Flyway migration
- **Goal**: `mvn test` runs on a Spring Boot scaffold
- **Tasks**: Spring Boot scaffold under `backend/`; add Flyway, JPA, Security, Testcontainers; write V1 (extensions) + V2 (tenants); one context-boot smoke test
- **Files**: `backend/pom.xml`, `Application.java`, `V1__extensions.sql`, `V2__tenants.sql`, one test
- **Evidence**: `mvn test` green
- **Exit**: CI workflow runs `mvn test` on PR

### Day 5 — Tenancy + RLS hardening
- **Goal**: Cross-tenant denial proven in test
- **Tasks**: V26 enable_rls; `TenantContext` ThreadLocal + filter; Testcontainers test inserts two tenants and asserts isolation
- **Evidence**: Test `tenantAcannotReadTenantB` passes
- **Exit**: First non-trivial green CI run

### Day 6 — Deployment readiness (local)
- **Goal**: Local docker-compose stand-up
- **Tasks**: `infra/docker-compose.yml` (postgres + pgadmin); `Dockerfile.backend`; `application-dev.yml`
- **Evidence**: `docker compose up` boots; `/actuator/health` → UP
- **Exit**: One-command local stack

### Day 7 — Handoff package
- **Goal**: Next session can resume cold
- **Tasks**: Update `01_CURRENT_STATUS.md`; add `SESSION_RESUME.md` with verbatim resume prompt; populate `06_TESTING_EVIDENCE/` with real outputs
- **Evidence**: Resume prompt tested via `/clear` + re-prompt
- **Exit**: Status doc dated today; every "UNVERIFIED" entry resolved or attached to a verify command

---

## 11. Final Answer

1. **Current state, one sentence**: A planning-complete, zero-code multi-tenant SaaS project with an unusually mature AI-context archive but no repository, no environment verification, and no implementation.
2. **Most dangerous assumption**: That the 2026-04-08 stack + frontend ownership decisions still hold today (2026-05-19) without re-confirmation from Anep.
3. **First document to create/update**: Project-root `CLAUDE.md` distilling `00_PROJECT_SOURCE_OF_TRUTH.md` into agent-actionable rules; in parallel refresh `01_CURRENT_STATUS.md` with today's date and the Anep outcome.
4. **First technical action**: Run Phase 0 verification commands and capture output to `docs/audits/PHASE0_VERIFICATION.md`.
5. **First verification command** (PowerShell): `java -version; mvn -v; node -v; docker ps; gh auth status`
6. **Proceed with**: **planning + audit** (refresh SoT, confirm Anep outcome, write project-root `CLAUDE.md`) → then **scaffolding** (Phase 0 → Phase 1). Do not begin feature implementation until Days 1–3 are complete.

---

*Audit produced 2026-05-19. Re-run after any of the following: dev env verified, Anep meeting outcome recorded, `git init` performed, first commit made.*

~~~~


## SOURCE: projects/baiti/docs/blueprint/00_REPOSITORY_INVENTORY.md

SHA256 of original: dcb60d5f61f634d6aa60490527b2603026a7a6a9ce9c435039503946dd9b9904

~~~~text
# BAiTI — Repository Inventory & Discovery Report

> **Blueprint document 0 of 9** | Produced: 2026-07-07
> **Project**: BAiTI (formerly MyComunity) — multi-tenant SaaS condominium/community management
> **Status of project**: PRE-DEVELOPMENT. Zero code. No git repo. This document inventories every artifact that exists today, rules on contradictions between them, and declares the canonical sources the rest of the blueprint is built on.

---

## 1. Complete Artifact Inventory

### 1.1 Root-level artifacts

| Artifact | Type | Date | Size | Verdict |
|---|---|---|---|---|
| `MyComunity 1.0 data model.pdf` | ERD diagram, 23 tables with column lists | 2026-03-22 | 166 KB | **Source schema.** Authoritative for table/column *inventory*; NOT authoritative for spelling or normalization (see §3). |
| `MyComunity_PLAN.txt` | 527-line SDLC plan (stack, tenancy, migrations, CI/CD, risks) | 2026-04-08 | 25 KB | **Primary planning source.** Still sound. Superseded on naming (MyComunity → BAiTI) and corrected on three defects (§3). |

### 1.2 `meeting/` — Anep alignment materials (2026-04-08)

| Artifact | Purpose | Verdict |
|---|---|---|
| `01_MEETING_BRIEF.md` | Agenda + decisions needed from Anep (vision, MVP split, stack, collaboration model, timeline) | Historical prep doc. **Meeting outcome was never recorded** — this remains the single biggest open item (§5). |
| `02_STACK_RATIONALE.md` | Why Spring Boot / PostgreSQL / React / multi-tenant / monorepo | Current. Adopted into this blueprint's architecture rationale. |
| `03_SPRINGBOOT_REFRESHER.md` | Laravel→Spring Boot translation cheat sheet with code patterns | Reference doc, valid. Its code idioms (entity/repo/service/controller/DTO shapes) are adopted as the project's canonical backend idiom. |
| `04_REACT_REFRESHER.md` | React 18 + TS + Vite stack patterns | Reference doc, valid. Its idioms (TanStack Query, Zustand, RHF+Zod, Axios interceptors) are adopted as the canonical frontend idiom. One security caveat adopted with modification: token storage (see 03_ARCHITECTURE §7.4). |

### 1.3 `docs/ai-context/` — AI memory archive (2026-05-10)

| Artifact | Verdict |
|---|---|
| `README.md` | Archive protocol: status labels, source-of-truth hierarchy, update rules. **Adopted** — this blueprint session complies with its update rules. |
| `00_PROJECT_SOURCE_OF_TRUTH.md` | Stable facts: stack, naming conventions, roles, architecture non-negotiables, migration sequence. Current except: project name (now BAiTI), table-count arithmetic (§3.1), migration ordering defect (§3.3). |
| `01_CURRENT_STATUS.md` | Status as of 2026-05-10: zero code, Phase 0 unverified. Still accurate as of 2026-07-07; refreshed by this session (see `docs/ai-context/01_CURRENT_STATUS.md`). |
| `03_BUG_HISTORY/` (3 files) | Empty templates + pre-implementation risk watchlist (R6, R11, R12, R13). No bugs possible yet. |
| `04_DATABASE_STATE/` (3 files) | Migration table (V1–V29 PLANNED), schema assumptions (base-entity columns, RLS pattern, composite uniques), seed strategy (V27 template roles, V29 two synthetic tenants, PDPA rules). All adopted and extended in 04_DATABASE_DESIGN. |
| `06_TESTING_EVIDENCE/` (3 files) | Empty templates + planned browser-test flows for Phases 5 and 8. Flow definitions adopted into 06_TESTING_STRATEGY (UAT section). |
| `08_DOC_ALIGNMENT/` (2 files) | Docs-vs-code matrix (everything DOC AHEAD OF CODE, as expected pre-code) + doc inventory. Notes a stale `.orchestrator/sessions/MYCOMUNITY_SESSION_2026-04-01.md` upstream (outside this folder) — superseded, ignore. |

### 1.4 `docs/audits/` — most recent authority (2026-05-19)

| Artifact | Verdict |
|---|---|
| `PROJECT_STATE_AUDIT_2026-05-19.md` | 8-role delivery audit. Classification: **A (new project) / H (AI-assisted) / hidden risk I (session continuity)**. Its documentation-gap analysis (§4 of that doc) is the requirements list this blueprint fulfils: SRS, user stories, acceptance criteria, service contracts, API surface, DDL/FK/index map, access-control matrix, threat model, test pyramid, UAT plan, deployment/rollback guides, env-var inventory. |
| `BAITI_LAUNCH_PROMPT.md` | **Newest instruction document (2026-05-19). Establishes the rename MyComunity → BAiTI** with cheat sheet: folder `baiti`, repo `baiti`, package root `my.baiti`, app class `BaitiApplication`, subdomain `condoA.baiti.app` (TBD). Also defines the bootstrap sequence (env verify → CLAUDE.md → naming ADR → repo bootstrap → backend skeleton → V1/V2 → RLS proof) which this blueprint's roadmap and packets incorporate as Milestones M0–M2. |

### 1.5 Tooling residue

| Artifact | Verdict |
|---|---|
| `.memsearch/memory/2026-05-10.md`, `2026-06-02.md` | 19-byte session stubs (`## Session HH:MM`). No content. Ignore. |

### 1.6 What does NOT exist (confirmed by direct inspection)

No `.git/`, no `src/`, no `pom.xml`, no `package.json`, no Dockerfile/docker-compose, no `.gitignore`, no `.env.example`, no `README.md`, no project-root `CLAUDE.md`, no Flyway migration, no test, no CI workflow. **Zero lines of application code.**

---

## 2. Canonical Source Ruling

Where documents overlap or conflict, the rest of this blueprint uses this precedence:

1. **`docs/audits/BAITI_LAUNCH_PROMPT.md`** (2026-05-19) — naming (BAiTI), bootstrap sequencing, hard rules
2. **`MyComunity_PLAN.txt`** (2026-04-08) — stack, tenancy architecture, CI/CD, risks *(as corrected by §3 below)*
3. **`MyComunity 1.0 data model.pdf`** — table/column inventory only, never spelling
4. `docs/ai-context/00_PROJECT_SOURCE_OF_TRUTH.md` + `04_DATABASE_STATE/` — conventions, base-entity pattern, seed rules
5. `docs/audits/PROJECT_STATE_AUDIT_2026-05-19.md` — gap list, risk register
6. `meeting/` docs — rationale and idiom reference

**This blueprint (`docs/blueprint/`) now supersedes items 1–6 as the implementation reference.** The legacy documents remain for traceability; any conflict between them and `docs/blueprint/` resolves in favour of the blueprint.

---

## 3. Contradictions & Defects Found During Discovery

These were found by cross-checking the PDF against every planning document. They are **corrected in this blueprint** and must not be re-introduced by implementation agents.

### 3.1 The "22 tables" count is wrong — the PDF contains 23

Every planning doc says "22-table schema". Direct count of the PDF: **23 tables** (`block`, `units`, `residents`, `family_members`, `users`, `roles`, `permissions`, `roles_permissions`, `bilings`, `payments`, `payment_methods`, `complaint_categories`, `complaints`, `complaints_updates`, `maintenance_requests`, `facilities`, `facility_bookings`, `announcements`, `events`, `visitors`, `visitor_pre_registrations`, `notification`, `activity_logs`).

Final schema = 23 PDF tables + `tenants` + `refresh_tokens` = **25 tables** (26 if the recommended `super_admins` table is confirmed). See 04_DATABASE_DESIGN.

### 3.2 The PDF contains more typos than the plan's correction list

Plan already corrects: `tittle`→`title` (announcements, events), `loacation`→`location`, `messaage`→`message`, `billings`→`bills`, `complaints_updates`→`complaint_updates`, `resident_type(Owner/Type)`→`OWNER|TENANT`.

**Newly found in this discovery pass — additional mandatory corrections:**

| PDF (verbatim) | Corrected | Where |
|---|---|---|
| `premission_id` | `permission_id` | `roles_permissions` pivot |
| `submitted at` (space) | `submitted_at` | `complaints` |
| `update_at` | `updated_at` | `complaints_updates` |
| `block` (singular table name) | `blocks` | property domain |
| `notification` (singular table name) | `notifications` | system domain |
| `Floor_no` (capitalised) | `floor_no` | `units` |
| `bilings` (PDF actually spells it with one *l*, not `billings` as the plan says) | `bills` | finance domain |
| `Id` / `Name` / `Description` (capitalised columns) | `id` / `name` / `description` | throughout |

### 3.3 Migration-sequence defects in the plan

1. **Internal numbering conflict**: Plan §5.4 says V25=enable_rls, V26=seed_roles, V27=seed_dev, V28=refresh_tokens. Plan §8 / Source-of-Truth / migration_status say V26=enable_rls, V27=seed_roles, V28=refresh_tokens, V29=seed_dev. The §8 numbering was the intended one — but both share defect 2:
2. **`refresh_tokens` is created AFTER `enable_rls`** — a blanket RLS migration at V26 cannot apply a policy to a table that doesn't exist until V28. Fixed sequence in 04_DATABASE_DESIGN §6: all tables first, RLS enablement after the last table, seeds last.
3. **RLS owner-bypass not addressed anywhere**: PostgreSQL RLS does **not** apply to the table owner or superusers unless `FORCE ROW LEVEL SECURITY` is set. Flyway (owner) and the application must connect as **different database roles**, and every RLS'd table needs `FORCE`. No planning document mentions this; without it the entire three-layer isolation story is void. Fixed in 03_ARCHITECTURE §6 and 04_DATABASE_DESIGN §7.
4. **`SET LOCAL` semantics**: `SET LOCAL` is a no-op outside a transaction. The plan's "Hibernate interceptor sets PG session var" needs a concrete, pool-safe mechanism. Specified in 03_ARCHITECTURE §6.3.

### 3.4 Normalization gap in the PDF

`payments.payment_method` is a free-text column even though a `payment_methods` table exists. Corrected to `payments.payment_method_id UUID FK → payment_methods(id)` (04_DATABASE_DESIGN §4, finance domain).

### 3.5 Naming

The launch prompt (newest doc) renames the project **BAiTI**. Every new artifact — including all nine blueprint documents — uses BAiTI naming: folder `baiti`, repo `baiti`, package `my.baiti`, class `BaitiApplication`. Legacy filenames (`MyComunity_PLAN.txt`, the PDF) are retained untouched for traceability.

---

## 4. Blueprint Package Map (what this discovery feeds)

| Blueprint doc | Fulfils | Primary inputs |
|---|---|---|
| `00_REPOSITORY_INVENTORY.md` | Phase 1 — Discovery | This document |
| `01_SRS.md` | Phase 2 — Requirements | Plan §1–2, meeting brief, PDF, audit gap list |
| `02_SYSTEM_ANALYSIS.md` | Phase 3 — Analysis | Plan §2/§6, PDF relationships, meeting brief MVP split |
| `03_ARCHITECTURE.md` | Phase 4 — Architecture | Plan §5–7, stack rationale, refreshers, §3 corrections |
| `04_DATABASE_DESIGN.md` | Phase 5 — Database | PDF (columns), plan §5.4, schema_assumptions, §3 corrections |
| `05_QUALITY_ATTRIBUTES.md` | Phase 6 — Quality | Plan §3/§9, audit §6, root SOP §4.4/§8 |
| `06_TESTING_STRATEGY.md` | Phase 7 — Testing | Plan §5.7, testing-evidence templates, audit §7 |
| `07_IMPLEMENTATION_ROADMAP.md` | Phase 8 — Roadmap | Plan §8, launch prompt phases, meeting brief MVP split |
| `08_ai_packets/` | Phase 9 — AI packets | All of the above |
| `README.md` (blueprint index) | Phase 10 — Final package | All of the above |

---

## 5. Open Items Carried Into the Blueprint (decision register)

| # | Item | Owner | Blocks | Blueprint treatment |
|---|---|---|---|---|
| D1 | Anep meeting outcome (stack sign-off, frontend ownership) | Faisal ↔ Anep | ~~Frontend implementation~~ | **RESOLVED 2026-07-07** — user confirmed all points; recorded in `meeting/05_OUTCOME.md`; G-ANEP cleared |
| D2 | GitHub repo location + visibility | Faisal ↔ Anep | First `git push` only | **RESOLVED 2026-07-07** — `github.com/FaisalHanafi98/baiti`, private; push itself still needs explicit instruction (CON-4) |
| D3 | Deployment target | Faisal | Milestone M6 only | **RESOLVED 2026-07-07** — Fly.io, Singapore region (executed at P18) |
| D4 | Billing currency (MYR-only vs multi-currency) | Anep (domain) | Finance module | **Blueprint decision: MYR-only, `amount NUMERIC(12,2)` + ISO currency column defaulted `'MYR'`** — reversible, no schema migration needed later |
| D5 | Language support (EN vs EN+BM) | Anep (domain) | UI copy only | **Blueprint decision: EN-only strings, but i18n-ready from day 1** (react-i18next scaffold, no hard-coded strings) |
| D6 | Super-admin model | Faisal | Tenancy module | **Blueprint decision: separate `super_admins` table** (04_DATABASE_DESIGN §4.1) — recommended by plan, now locked with rationale |
| D7 | Mobile timeline | Both | Nothing (post-v1.0) | Out of scope for v1.0; React chosen to keep the door open |

---

*Discovery performed 2026-07-07 by direct inspection of every file in the repository, including a full read of the data-model PDF. No repository content was modified other than the addition of `docs/blueprint/` and the ai-context refresh mandated by the archive protocol.*

~~~~


## SOURCE: projects/baiti/docs/blueprint/01_SRS.md

SHA256 of original: a4042d7db7f260da8c0e8c9c54ce2cdb9df3908ebd99b30c8197fd31652062bf

~~~~text
# BAiTI — Software Requirements Specification (SRS)

> **Blueprint document 1 of 9** | Produced: 2026-07-07
> **System**: BAiTI — multi-tenant SaaS condominium/community management platform
> **Requirement IDs are stable.** Implementation packets, tests, and acceptance criteria reference them. Never renumber; deprecate with a strikethrough note instead.

---

## 1. Introduction

### 1.1 Purpose
BAiTI lets a management office run a residential community — property records, residents, billing, complaints, maintenance, facilities, communications, and visitor control — from one web application. One deployment serves many communities ("tenants"); each tenant's data is completely isolated from every other tenant's.

### 1.2 Intended audience
Implementation AI agents and the two collaborators (Faisal — backend lead; Anep — frontend lead, pending confirmation). This SRS is the contract that 02–08 of the blueprint elaborate.

### 1.3 Definitions

| Term | Meaning |
|---|---|
| **Tenant** | A customer community (one condominium/apartment complex). NOT a person renting a unit. |
| **Resident** | A person living in a unit. `resident_type` distinguishes **OWNER** from **TENANT_OCCUPANT** (the renting person — renamed from the PDF's "Tenant" value to avoid collision with the SaaS meaning; DB enum value remains `TENANT` for fidelity to the domain language, code must comment the distinction). |
| **Unit** | An apartment/lot within a block. |
| **Block** | A building/tower within the community. |
| **MC** | Management corporation / management office staff. |
| **RLS** | PostgreSQL Row-Level Security. |

### 1.4 Product scope (one paragraph)
v1.0 is a web application (desktop-first, responsive) with five must-have modules — auth/RBAC, property setup, residents, billing/payments, complaints/maintenance — on a foundation that is multi-tenant from the first migration. v1.x adds facilities, visitors, community communications, and notifications. Mobile (React Native) is explicitly post-v1.0. There is no payment-gateway integration in v1.0 (payments are recorded, not processed).

---

## 2. Business Requirements

| ID | Requirement | Rationale |
|---|---|---|
| BR-1 | One deployment shall serve N independent communities with zero data visibility across communities. | SaaS economics; the product is sellable to many condos without per-customer deployments. |
| BR-2 | The platform shall support the full money trail for community dues: bill issued → payment recorded → receipt referenced. | The finance module is the primary value driver for management offices. |
| BR-3 | Residents shall be able to raise and track complaints and maintenance requests without visiting the office. | Core resident-facing value; reduces MC workload. |
| BR-4 | The MC shall control who can do what via roles and granular permissions. | Offices have staff with different responsibilities (admin vs guard). |
| BR-5 | The system shall keep an audit trail of security-relevant actions. | Dispute resolution, accountability, PDPA expectations. |
| BR-6 | The codebase shall be a portfolio-grade demonstration of enterprise engineering (TDD, CI, layered security). | Explicit collaborator goal; shapes quality bars, not features. |
| BR-7 | Personal data shall be handled per Malaysian PDPA: no real personal data in the repository, seeds, or logs. | Legal compliance; root SOP §8.2. |
| BR-8 | The architecture shall not block a future React Native mobile client or future payment-gateway integration. | Stated product direction. |

---

## 3. User Classes (Personas)

| Persona | Description | Primary goals |
|---|---|---|
| **Super Admin** (platform) | Operates the BAiTI platform itself. Not a member of any tenant. | Onboard/suspend tenants; platform health. |
| **Admin** (tenant) | Head of the management office for one community. | Configure blocks/units/roles/users; oversee everything in their tenant. |
| **Manager** (tenant) | Operations staff. | Issue bills, record payments, work complaints and maintenance, approve bookings, post announcements. |
| **Resident** (tenant) | Owner or tenant-occupant of a unit. | View own bills, pay-and-prove, raise complaints/requests, book facilities, pre-register visitors, read announcements. |
| **Guard** (tenant) | Guardhouse staff. | Log walk-in visitors, verify pre-registrations, record entry/exit. |
| **System** | Scheduled/async processes. | Generate notifications, write audit logs, expire tokens. |

---

## 4. Functional Requirements

Priorities: **M** = Must (v1.0) · **S** = Should (v1.x) · **C** = Could (later). The M/S split follows the MVP proposal in `meeting/01_MEETING_BRIEF.md`; it is the blueprint baseline pending Anep ratification (decision D1).

### 4.1 Tenancy (FR-TEN) — foundation, Must

| ID | Requirement | Pri |
|---|---|---|
| FR-TEN-01 | Super Admin shall create a tenant with a unique slug, name, and status; creation shall atomically seed the tenant's default roles and permissions from templates and create the tenant's first Admin user. | M |
| FR-TEN-02 | Tenant creation shall be idempotent on slug: re-submitting the same slug shall not create a duplicate or a partially-seeded tenant. | M |
| FR-TEN-03 | Every domain record shall belong to exactly one tenant; no API response shall ever contain another tenant's data, enforced at JWT, application, and database (RLS) layers. | M |
| FR-TEN-04 | Requests shall resolve their tenant from the `X-Tenant-Slug` header (dev) or subdomain (prod); a request whose JWT tenant claim does not match the resolved tenant shall be rejected with 401. | M |
| FR-TEN-05 | A request with no resolvable tenant context shall fail closed (no data returned), including for raw SQL paths. | M |
| FR-TEN-06 | Super Admin shall list tenants and set tenant status (`ACTIVE`, `SUSPENDED`); users of a suspended tenant shall be unable to authenticate. | S |

### 4.2 Authentication (FR-AUTH) — Must

| ID | Requirement | Pri |
|---|---|---|
| FR-AUTH-01 | Users shall log in with tenant + email + password; success returns an access token (15 min, HS256; claims: `userId`, `tenantId`, `roles`, `permissions`) and a refresh token (7 days, rotating, stored server-side). | M |
| FR-AUTH-02 | Passwords shall be stored bcrypt-hashed (cost 12); never logged, never returned. | M |
| FR-AUTH-03 | `POST /api/auth/refresh` shall rotate the refresh token; a re-used (already-rotated) refresh token shall invalidate the whole token family and require re-login. | M |
| FR-AUTH-04 | `POST /api/auth/logout` shall revoke the presented refresh token. `GET /api/auth/me` shall return the authenticated user's profile, roles, and permissions. | M |
| FR-AUTH-05 | Login shall not reveal whether email or password was wrong, and shall not reveal tenant existence to unauthenticated callers. | M |
| FR-AUTH-06 | Failed logins shall be rate-limited per (tenant, email) and per IP. | M |
| FR-AUTH-07 | Password reset via emailed time-boxed token. | S |

### 4.3 RBAC (FR-RBAC) — Must

| ID | Requirement | Pri |
|---|---|---|
| FR-RBAC-01 | Each user shall have exactly one role (per the data model); each role maps to many permissions via `roles_permissions`. | M |
| FR-RBAC-02 | Default roles per tenant: Admin, Manager, Resident, Guard — seeded from templates at tenant creation; Admins may edit role-permission assignments within their tenant. | M |
| FR-RBAC-03 | Every mutating endpoint and every list/read endpoint shall be guarded by a named permission (e.g. `COMPLAINT_CREATE`, `BILL_READ_ALL`); enforcement is method-level (`@PreAuthorize`), not just UI hiding. | M |
| FR-RBAC-04 | Residents shall only read their own records (own bills, own complaints, own bookings, own visitors); "own-record" scoping is a service-layer rule on top of tenant scoping. | M |
| FR-RBAC-05 | Admin shall manage users in their tenant: create, deactivate, assign role. Deactivated users cannot authenticate and their refresh tokens are revoked. | M |

### 4.4 Property (FR-PROP) — Must

| ID | Requirement | Pri |
|---|---|---|
| FR-PROP-01 | Admin shall CRUD blocks (name unique per tenant, description). | M |
| FR-PROP-02 | Admin shall CRUD units within a block: `unit_no` (unique per block), `type`, `floor_no`, `status` (`OCCUPIED`/`VACANT`). | M |
| FR-PROP-03 | A block with units shall not be deletable (restrict); a unit with active residents shall not be deletable. | M |
| FR-PROP-04 | Unit status shall reflect residency automatically: assigning an active resident marks it `OCCUPIED`; removing the last one marks it `VACANT`. | S |

### 4.5 Residents & family (FR-RES) — Must

| ID | Requirement | Pri |
|---|---|---|
| FR-RES-01 | Admin/Manager shall register a resident: link to a user account (optional at creation, required for portal access), unit, name, phone, email, `resident_type` (`OWNER`/`TENANT`), `status` (`ACTIVE`/`MOVED_OUT`). | M |
| FR-RES-02 | A resident shall belong to exactly one unit at a time; a unit may house multiple residents. | M |
| FR-RES-03 | Residents/Admin shall CRUD family members under a resident: name, relationship, age, contact number. Family members are records, not login accounts. | M |
| FR-RES-04 | Moving a resident out shall retain history (soft status change, not delete) and revoke portal access if a user account is linked. | S |

### 4.6 Finance (FR-FIN) — Must

| ID | Requirement | Pri |
|---|---|---|
| FR-FIN-01 | Manager/Admin shall issue bills against a unit: billing month, amount (MYR, `NUMERIC(12,2)`), due date, status (`UNPAID`/`PAID`/`OVERDUE`/`CANCELLED`). One bill per (unit, billing_month, bill type) — duplicates rejected. | M |
| FR-FIN-02 | Manager shall record payments against a bill: paying resident, amount, payment method (FK to tenant's configured methods), receipt number, optional proof-of-payment file upload. | M |
| FR-FIN-03 | A bill shall become `PAID` when recorded payments cover its amount; partial payments leave it `UNPAID` with a computed balance. Overpayment shall be rejected. | M |
| FR-FIN-04 | Residents shall view their own units' bills and payment history; Managers/Admins view all in tenant. | M |
| FR-FIN-05 | Admin shall CRUD tenant payment methods (e.g. bank transfer, cash, cheque). | M |
| FR-FIN-06 | Amounts shall never be floats anywhere in the stack (DB `NUMERIC`, Java `BigDecimal`, TS strings/int cents at the boundary). | M |
| FR-FIN-07 | Bills unpaid past due date shall be flagged `OVERDUE` (scheduled job); Managers shall see an arrears view per unit/resident. | S |
| FR-FIN-08 | Payment-gateway integration (FPX/card). | C |

### 4.7 Complaints (FR-CMP) — Must

| ID | Requirement | Pri |
|---|---|---|
| FR-CMP-01 | Residents shall submit complaints: category (tenant-managed list), title, description, auto-captured unit and timestamp. | M |
| FR-CMP-02 | Complaint lifecycle: `OPEN → IN_PROGRESS → RESOLVED → CLOSED` (+ `REJECTED` from OPEN). Transitions restricted to Manager/Admin except that the submitting resident may close their own resolved complaint. | M |
| FR-CMP-03 | Managers/Admins shall append status updates with a message; the full update trail is visible to the complaint's resident and staff. | M |
| FR-CMP-04 | New complaints shall notify Manager-role users of that tenant (in-app notification record). | M |
| FR-CMP-05 | Admin shall CRUD complaint categories. | M |

### 4.8 Maintenance (FR-MNT) — Must

| ID | Requirement | Pri |
|---|---|---|
| FR-MNT-01 | Residents (or staff on their behalf) shall create maintenance requests: unit, description, priority (`LOW`/`MEDIUM`/`HIGH`/`URGENT`). | M |
| FR-MNT-02 | Request lifecycle: `PENDING → APPROVED → IN_PROGRESS → COMPLETED` (+ `REJECTED` from PENDING); transitions by Manager/Admin. | M |
| FR-MNT-03 | Managers shall view a queue filterable by status, priority, and block. | M |

### 4.9 Facilities (FR-FAC) — Should (v1.x)

| ID | Requirement | Pri |
|---|---|---|
| FR-FAC-01 | Admin shall CRUD facilities: name, location, capacity, rules text, status (`AVAILABLE`/`MAINTENANCE`/`CLOSED`). | S |
| FR-FAC-02 | Residents shall book a facility for a date + time slot; overlapping bookings for the same facility/slot shall be rejected at the database level (exclusion/unique constraint), not just in code. | S |
| FR-FAC-03 | Booking lifecycle: `PENDING → APPROVED/REJECTED → CANCELLED`; approval by Manager/Admin, recorded with approver. | S |

### 4.10 Community (FR-COM) — Should (v1.x)

| ID | Requirement | Pri |
|---|---|---|
| FR-COM-01 | Manager/Admin shall post announcements: title, content, optional attachment, target audience (`ALL`/`OWNERS`/`TENANTS`), posted timestamp. Residents see only announcements targeted at their resident type. | S |
| FR-COM-02 | Manager/Admin shall CRUD events: title, start/end datetime, location, description. Residents view a calendar/list. | S |

### 4.11 Visitors (FR-VIS) — Should (v1.x)

| ID | Requirement | Pri |
|---|---|---|
| FR-VIS-01 | Residents shall pre-register visitors: visitor name, visit date; system issues a unique approval code within the tenant. | S |
| FR-VIS-02 | Guards shall verify an approval code and check the visitor in; walk-ins shall be recordable directly (name, vehicle no, reason, host resident). | S |
| FR-VIS-03 | Guards shall record entry and exit times; an on-site list (entered, not exited) shall be visible to Guards/Managers. | S |
| FR-VIS-04 | Approval codes shall be single-use and valid only on the visit date. | S |

### 4.12 Notifications (FR-NOT) — Should (interface from day 1)

| ID | Requirement | Pri |
|---|---|---|
| FR-NOT-01 | The system shall write in-app notification records (user, title, message, read flag) for: new complaint (→ Managers), complaint status change (→ complaint's resident), booking decision (→ booker), new bill (→ unit's residents). | S |
| FR-NOT-02 | Users shall list their notifications and mark them read; unread count available for the UI badge. | S |
| FR-NOT-03 | The notification dispatch shall be behind a service interface so email/SMS/push channels can be added without touching call sites. | M (interface) |

### 4.13 Audit (FR-AUD) — Must (lightweight from day 1)

| ID | Requirement | Pri |
|---|---|---|
| FR-AUD-01 | The system shall append an activity log (user, action, IP, timestamp) for: login success/failure, logout, token refresh, user/role/permission changes, tenant changes, bill/payment mutations, and all deletes. | M |
| FR-AUD-02 | Activity logs shall be append-only via the application (no update/delete endpoints); Admin may read their tenant's logs, Super Admin may read platform logs. | M |
| FR-AUD-03 | Audit writes shall be non-blocking (async) and their failure shall never fail the business operation, but shall be surfaced in application logs. | M |

---

## 5. Non-Functional Requirements

| ID | Category | Requirement |
|---|---|---|
| NFR-PERF-01 | Performance | 95th-percentile API response < 200 ms for CRUD reads at v1.0 scale (≤ 50 tenants, ≤ 20k units total); list endpoints paginated (default 20, max 100). |
| NFR-PERF-02 | Performance | First contentful paint < 3 s on a mid-range laptop over 10 Mbps; frontend bundle code-split per route. |
| NFR-SEC-01 | Security | Tenant isolation enforced at three independent layers (JWT claim, TenantContext, PostgreSQL RLS with `FORCE ROW LEVEL SECURITY` and a non-owner app DB role). A single-layer failure shall not leak data. |
| NFR-SEC-02 | Security | OWASP Top 10 addressed; all input validated at the boundary (Bean Validation / Zod); no string-concatenated SQL; dependency scanning (OWASP Dependency-Check, npm audit) gate CI at high/critical. |
| NFR-SEC-03 | Security | No secrets in the repository ever; configuration via environment variables; `.env.example` documents every variable. |
| NFR-SEC-04 | Security | Cross-tenant access attempts shall return 404 (resource invisible), never 403 (existence leak). |
| NFR-REL-01 | Reliability | Financial writes transactional; no bill/payment can be half-written. Tenant onboarding atomic (FR-TEN-02). |
| NFR-REL-02 | Reliability | RPO ≤ 24 h (nightly DB backup) and RTO ≤ 4 h at v1.0; both tightened post-v1.0. Restore procedure rehearsed before production go-live. |
| NFR-AVL-01 | Availability | v1.0 target 99.5 % monthly (single-node PaaS acceptable); health endpoint (`/actuator/health`) for platform probes. |
| NFR-MNT-01 | Maintainability | Backend line coverage ≥ 70 % (JaCoCo, CI-enforced on changed files), frontend ≥ 60 % (Vitest); ArchUnit rules enforce package boundaries and `TenantAwareBaseEntity` inheritance. |
| NFR-MNT-02 | Maintainability | API contract is OpenAPI 3, generated from code; frontend types generated from the contract (`openapi-typescript`) — hand-written API types are forbidden. |
| NFR-ACC-01 | Accessibility | WCAG 2.1 AA: 4.5:1 contrast, full keyboard operability, visible focus, labels on all inputs, 44×44 px touch targets. |
| NFR-I18N-01 | i18n | All user-facing strings behind an i18n layer from the first screen (EN shipped; BM addable without code changes). Dates/times stored UTC, displayed Asia/Kuala_Lumpur. |
| NFR-OBS-01 | Observability | Structured JSON logs with `tenant_id`, `user_id`, `request_id` correlation; Spring Actuator + Prometheus metrics; error rate and p95 latency visible per environment. |
| NFR-CMP-01 | Compliance | PDPA: synthetic data only in seeds/tests/fixtures; no personal data in logs; data export/delete-on-request achievable per tenant (documented procedure, not necessarily self-serve in v1.0). |
| NFR-PORT-01 | Portability | Runs anywhere Docker runs; no PaaS-proprietary services in v1.0 (file storage behind a `StorageService` interface: local FS dev → S3-compatible prod). |

---

## 6. Constraints

| ID | Constraint |
|---|---|
| CON-1 | Stack is fixed: Spring Boot 3.x / Java 17 / Maven / PostgreSQL 16 / Flyway / React 18 / TypeScript / Vite / Tailwind (decision record: `meeting/02_STACK_RATIONALE.md`). |
| CON-2 | Development on Windows 11; dev database via Docker Compose only (no host PostgreSQL install). |
| CON-3 | Two part-time developers (~6 h/week each); roadmap must be sliced into evening-sized tasks. |
| CON-4 | Git workflow: user reviews every commit message before commit; no push without explicit instruction; no direct commits to `main`/`dev` once the repo exists. |
| CON-5 | TDD is mandatory for all implementation (root SOP); tenancy/security code additionally requires the isolation test suite green before any feature module starts. |
| CON-6 | Naming is BAiTI everywhere in new artifacts: folder `baiti`, repo `baiti`, package `my.baiti`, class `BaitiApplication`. Legacy files keep their names. |
| CON-7 | Budget ≈ hobby-tier: one small PaaS instance + managed/containerised Postgres must suffice for v1.0. |

---

## 7. Assumptions

| ID | Assumption | If false → |
|---|---|---|
| ASM-1 | The 2026-04-08 stack decision still stands (strongly implied by the 2026-05-19 launch prompt). | Re-run stack decision; blueprint architecture docs must be regenerated. |
| ASM-2 | Anep accepts the MVP module split proposed in the meeting brief. | Re-prioritise §4 M/S labels; roadmap epics re-order (structure unaffected). |
| ASM-3 | v1.0 scale ≤ 50 tenants, ≤ 2 000 units/tenant, ≤ 10 concurrent staff users/tenant. | Revisit NFR-PERF-01 targets and index strategy (04_DATABASE_DESIGN §8). |
| ASM-4 | Payments are recorded manually by staff in v1.0 (no gateway). | Finance module scope grows; add gateway epic. |
| ASM-5 | A single role per user is sufficient (matches PDF `users.role_id`). | Move to user↔roles pivot; schema + RBAC changes (04_DATABASE_DESIGN notes the escape path). |

---

## 8. Unknowns & Open Questions (carried from decision register, 00_INVENTORY §5)

1. **D1** — Did the Anep meeting happen? Who owns the frontend? *(Blocks frontend packets only.)*
2. **D2** — GitHub location/visibility. *(Blocks first push only.)*
3. **D3** — Deployment target. *(Blocks Milestone M6 only; decision matrix ready in 03_ARCHITECTURE §12.)*
4. Bill types: is `billing_month` maintenance-fee-only, or are ad-hoc bills (fines, deposits) needed in v1.0? **Blueprint baseline: single bill type `MAINTENANCE_FEE` plus free-text `description`; `bill_type` enum column reserved.**
5. Should Guards see resident contact details? **Blueprint baseline: no — Guards see names/units only** (least privilege; reversible via permission grant).
6. File uploads (payment proof, announcement attachments): max size/type? **Blueprint baseline: 5 MB; jpg/png/pdf; stored via StorageService; virus scanning out of scope v1.0.**

---

## 9. Acceptance of this SRS

This SRS is implementation-ready as a baseline. Items marked with a "Blueprint baseline/decision" are deliberately decided-but-reversible so that work is never blocked on a stakeholder answer; each is flagged in the roadmap where a cheap reversal window closes.

*Traceability: BR → FR mapping is 1:N and evident from module groupings; FR → test mapping is defined in 06_TESTING_STRATEGY §9; FR → packet mapping in 08_ai_packets/README.*

~~~~


## SOURCE: projects/baiti/docs/blueprint/02_SYSTEM_ANALYSIS.md

SHA256 of original: 7cdbaef28ad76be8eff46c93c0b9b07ec21680e3767bf2d4d44e0c59ee52cfd4

~~~~text
# BAiTI — System Analysis

> **Blueprint document 2 of 9** | Produced: 2026-07-07
> Translates the SRS into modules, use cases, workflows (state machines), journeys, data flows, and the access-control matrix. Requirement IDs (FR-…) refer to `01_SRS.md`.

---

## 1. Scope

### In scope (v1.0)
Tenancy foundation · Auth/RBAC · Property (blocks, units) · Residents + family · Finance (bills, payments, methods) · Complaints · Maintenance · in-app notification records for M-priority triggers · Activity/audit log · Role dashboards (counts only).

### In scope (v1.x)
Facilities + bookings · Visitors + pre-registration · Announcements + events · Notification centre UI · Overdue/arrears job.

### Explicitly out of scope (non-goals until re-decided)
Payment gateway processing · mobile apps · multi-currency · Bahasa Malaysia strings (i18n scaffold only) · accounting/GL export · document management beyond single-file attachments · chat/messaging · IoT (barrier gates, intercom) · tenant self-signup (Super Admin onboards tenants manually) · email/SMS delivery (interface stubbed, channel = in-app only).

---

## 2. Module Map & Boundaries

```
                        ┌────────────────────────────────────────────┐
                        │                cross-cutting               │
                        │  tenancy · security · common · system      │
                        └────────────────────────────────────────────┘
   property ──▶ people ──▶ finance          complaints ──▶ system(notifications)
   (blocks,     (users,     (bills ←unit,    (complaints ←resident+unit+category)
    units)      residents,   payments ←bill+resident+method)
                family)      maintenance ←unit+resident
   facilities ←residents    community (announcements, events)   visitors ←residents
```

| Module (Java package `my.baiti.*`) | Owns tables | Exposes to other modules (interface only) | Depends on |
|---|---|---|---|
| `tenancy` | tenants | `TenantContext` (read), tenant admin API | — |
| `security` | refresh_tokens, super_admins | `CurrentUser`, permission evaluator | tenancy |
| `people` | users, roles, permissions, roles_permissions, residents, family_members | `UserService`, `ResidentService` (lookup) | security |
| `property` | blocks, units | `UnitService` (lookup, occupancy hook) | — |
| `finance` | payment_methods, bills, payments | `BillService` (query for dashboards) | property, people |
| `complaints` | complaint_categories, complaints, complaint_updates | — | people, property, system |
| `maintenance` | maintenance_requests | — | people, property, system |
| `facilities` | facilities, facility_bookings | — | people, system |
| `community` | announcements, events | — | people |
| `visitors` | visitors, visitor_pre_registrations | — | people, system |
| `system` | notifications, activity_logs | `NotificationService`, `ActivityLogService` | people |
| `common` | — (base entity, errors, paging) | `TenantAwareBaseEntity`, `ApiError` | — |

**Boundary rules** (ArchUnit-enforced): cross-module calls go through service interfaces, never repositories; only `security` imports JWT internals; every domain entity extends `TenantAwareBaseEntity`.

---

## 3. Use Case Inventory

Format: UC-id · primary actor · goal. Detailed flows exist only where behaviour is non-obvious (§4); CRUD use cases inherit the standard flow (validate → authorise → mutate → audit → respond).

### Tenancy & platform
- **UC-T1** Super Admin · onboard tenant (FR-TEN-01/02) — see §4.1
- **UC-T2** Super Admin · suspend/reactivate tenant (FR-TEN-06)
- **UC-T3** Super Admin · list tenants, view platform health

### Auth & account
- **UC-A1** Any user · log in (FR-AUTH-01) — see §4.2
- **UC-A2** Any user · refresh session silently (FR-AUTH-03)
- **UC-A3** Any user · log out; **UC-A4** view own profile (`/auth/me`)
- **UC-A5** Admin · create staff/resident user, assign role (FR-RBAC-05)
- **UC-A6** Admin · deactivate user (revokes refresh tokens)

### Property & people
- **UC-P1** Admin · set up blocks and units (FR-PROP-01/02)
- **UC-P2** Admin/Manager · register resident to unit (FR-RES-01/02)
- **UC-P3** Resident/Admin · manage family members (FR-RES-03)
- **UC-P4** Admin · move resident out (FR-RES-04)

### Finance
- **UC-F1** Manager · issue monthly bills (FR-FIN-01)
- **UC-F2** Manager · record payment with proof (FR-FIN-02/03) — see §4.3
- **UC-F3** Resident · view own bills/payments (FR-FIN-04)
- **UC-F4** Admin · manage payment methods (FR-FIN-05)
- **UC-F5** System · flag overdue bills nightly (FR-FIN-07, v1.x)

### Complaints & maintenance
- **UC-C1** Resident · submit complaint (FR-CMP-01) — see §4.4
- **UC-C2** Manager · progress complaint with updates (FR-CMP-02/03)
- **UC-C3** Resident · track own complaint trail
- **UC-M1** Resident · raise maintenance request (FR-MNT-01)
- **UC-M2** Manager · triage/progress request queue (FR-MNT-02/03)

### v1.x
- **UC-B1** Resident · book facility; **UC-B2** Manager · approve/reject (FR-FAC-02/03) — see §4.5
- **UC-V1** Resident · pre-register visitor (FR-VIS-01); **UC-V2** Guard · verify code & check in/out (FR-VIS-02/03) — see §4.6
- **UC-N1** Manager · post announcement (FR-COM-01); **UC-N2** Manager · manage events (FR-COM-02)
- **UC-X1** User · read notifications (FR-NOT-02)
- **UC-L1** Admin · review activity log (FR-AUD-02)

---

## 4. Key Business Workflows

### 4.1 Tenant onboarding (UC-T1) — must be atomic

```mermaid
sequenceDiagram
  participant SA as Super Admin
  participant API as POST /api/admin/tenants
  participant TX as one @Transactional boundary
  SA->>API: {slug, name, adminEmail, adminName}
  API->>TX: begin
  TX->>TX: 1. insert tenants row (slug unique — idempotency guard)
  TX->>TX: 2. copy role templates → roles (4 rows, tenant-scoped)
  TX->>TX: 3. copy permission templates → permissions + roles_permissions
  TX->>TX: 4. create Admin user (temp password, must-change flag)
  TX->>TX: 5. activity_log: TENANT_CREATED
  TX-->>API: commit (any failure ⇒ full rollback, no partial tenant)
  API-->>SA: 201 {tenantId, adminUserId}
```
Duplicate slug ⇒ 409, nothing written. **Note**: this transaction runs in the super-admin context, which operates outside normal tenant RLS scoping — see 03_ARCHITECTURE §6.5.

### 4.2 Login & tenant resolution (UC-A1)

1. Client sends `POST /api/auth/login` with credentials; tenant resolved from `X-Tenant-Slug` header (dev) / subdomain (prod) **before** authentication.
2. Unknown slug ⇒ generic 401 (no tenant-existence oracle, FR-AUTH-05). Suspended tenant ⇒ same generic 401.
3. Rate limiter checks (tenant,email) and IP buckets (FR-AUTH-06) ⇒ 429 when exceeded.
4. bcrypt verify; on success issue access JWT (claims `userId`,`tenantId`,`roles`,`permissions`) + rotating refresh token persisted in `refresh_tokens`.
5. `activity_logs` ← LOGIN_SUCCESS / LOGIN_FAILURE (async).

### 4.3 Bill → payment lifecycle (UC-F1/F2)

```mermaid
stateDiagram-v2
  [*] --> UNPAID: bill issued (Manager)
  UNPAID --> PAID: payments cover amount
  UNPAID --> OVERDUE: due date passed (nightly job, v1.x)
  OVERDUE --> PAID: payments cover amount
  UNPAID --> CANCELLED: Manager cancels (reason required)
  PAID --> [*]
  CANCELLED --> [*]
```
Recording a payment (one transaction): validate bill is payable → validate `amount_paid ≤ outstanding balance` → insert payment (method FK, receipt no, optional proof file via StorageService) → recompute status → notification to unit's residents → audit. Payments are immutable once written; corrections are compensating entries (accounting discipline, keeps the audit trail honest).

### 4.4 Complaint lifecycle (UC-C1/C2)

```mermaid
stateDiagram-v2
  [*] --> OPEN: resident submits
  OPEN --> IN_PROGRESS: Manager takes it
  OPEN --> REJECTED: Manager rejects (message mandatory)
  IN_PROGRESS --> RESOLVED: Manager resolves
  RESOLVED --> CLOSED: resident confirms OR Manager closes
  RESOLVED --> IN_PROGRESS: resident reopens (not satisfied)
  REJECTED --> [*]
  CLOSED --> [*]
```
Every transition writes a `complaint_updates` row (updated_by, message, resulting status) — the trail IS the collaboration record. Transitions emit notifications: to Managers on OPEN, to the resident on every other transition. Maintenance requests follow the same pattern with states `PENDING → APPROVED → IN_PROGRESS → COMPLETED / REJECTED`.

### 4.5 Facility booking (UC-B1/B2, v1.x)

`PENDING → APPROVED | REJECTED`, `PENDING/APPROVED → CANCELLED` (by booker before slot start). Double-booking prevented by DB constraint on (tenant_id, facility_id, booking_date, time_slot) where status in (PENDING, APPROVED) — a partial unique index, not application logic alone.

### 4.6 Visitor flow (UC-V1/V2, v1.x)

Pre-registration: resident creates → system generates approval code (unique per tenant, single-use, valid on visit_date only) → status `PENDING`. At the gate: Guard enters code → system shows visitor+host → Guard confirms ⇒ `visitors` row created with entry_time, pre-registration marked `USED`. Walk-in: Guard creates `visitors` row directly against a host resident. Exit: Guard stamps exit_time. On-site list = entry_time set, exit_time null.

---

## 5. User Journeys (v1.0 critical paths)

| # | Journey | Steps | Success signal |
|---|---|---|---|
| J1 | **Admin first-hour setup** | login (temp password → forced change) → create blocks → bulk-add units → add Manager/Guard users → register first residents | A resident can log in and see their unit |
| J2 | **Monthly billing run** | Manager → Finance → issue bills for month (per unit or bulk) → residents notified → resident views bill → pays offline → Manager records payment + proof → bill shows PAID | Zero bills in ambiguous state; balances correct |
| J3 | **Complaint round-trip** | Resident submits (photo later, v1.x) → Manager notified → takes → resolves with message → resident confirms close | Trail shows every hop with timestamps |
| J4 | **Guard shift** (v1.x) | Guard logs in on gate device → verifies code → checks in → checks out at exit | On-site list accurate at all times |
| J5 | **Platform onboarding** | Super Admin creates tenant → hands temp Admin credentials → J1 begins | Tenant fully seeded, isolated from day 0 |

Journey J1 defines the UI build order for the frontend packets: auth screens → property screens → people screens → finance → complaints.

---

## 6. Data Flow Views

### 6.1 The one request path everything follows

```
React (TanStack Query) → Axios (+JWT, +X-Tenant-Slug)
  → Spring Security filter chain: JWT validate → load principal
  → TenantContextFilter: claim vs resolved tenant match → TenantContext (ThreadLocal)
  → Controller (@Valid DTO, @PreAuthorize permission)
  → Service (business rules, @Transactional; own-record scoping for Residents)
  → Repository (JPA) → PostgreSQL [RLS: rows WHERE tenant_id = app.current_tenant]
  ← DTO response ← (async: ActivityLog, Notification via Spring events)
```

### 6.2 Side-effect flow (decoupled)

Domain services publish Spring application events (`ComplaintCreated`, `PaymentRecorded`, …). Two async listeners consume them: `ActivityLogListener` (audit rows) and `NotificationListener` (notification rows). Listener failure logs an error and never propagates (FR-AUD-03). This is in-process eventing — a message broker is deliberately NOT introduced at this scale (see 03_ARCHITECTURE §10).

### 6.3 Reporting/dashboard flow
Dashboards are plain aggregate queries (counts by status per tenant) behind the same RLS path — no separate read store at v1.0 scale.

---

## 7. External Integrations

| Integration | v1.0 | Later | Boundary |
|---|---|---|---|
| File storage (payment proofs, attachments) | Local filesystem volume | S3-compatible object store | `StorageService` interface from day 1 |
| Email | none (log-only stub) | SMTP provider for password reset, digests | `NotificationChannel` interface |
| SMS/WhatsApp | none | visitor codes, OTP | same interface |
| Payment gateway (FPX/card) | none — manual recording | Stripe/Billplz/toyyibPay evaluation | new `finance.gateway` sub-module; payments table already gateway-shaped (receipt_no, method FK) |
| Monitoring | Actuator + Prometheus scrape | hosted Grafana / alerting | standard endpoints |

No third-party integration is on the v1.0 critical path — this is deliberate de-risking.

---

## 8. Access-Control Matrix (role × permission)

Permission naming: `<RESOURCE>_<ACTION>`; `_ALL` suffix = tenant-wide scope, `_OWN` = own-records scope. This grid IS the seed content for `roles_permissions` templates (Packet 05) and the parametrised authorisation test matrix (06_TESTING_STRATEGY §5.3). ✓ = granted by default; Admin-editable per tenant (FR-RBAC-02).

| Permission | Admin | Manager | Resident | Guard |
|---|---|---|---|---|
| TENANT_SETTINGS_MANAGE | ✓ | — | — | — |
| USER_MANAGE / ROLE_MANAGE | ✓ | — | — | — |
| BLOCK_MANAGE / UNIT_MANAGE | ✓ | — | — | — |
| UNIT_READ_ALL | ✓ | ✓ | — | ✓ (unit no only) |
| RESIDENT_MANAGE | ✓ | ✓ | — | — |
| RESIDENT_READ_ALL | ✓ | ✓ | — | ✓ (name+unit only, D-baseline #5) |
| FAMILY_MANAGE_OWN | — | — | ✓ | — |
| BILL_MANAGE (issue/cancel) | ✓ | ✓ | — | — |
| BILL_READ_ALL | ✓ | ✓ | — | — |
| BILL_READ_OWN / PAYMENT_READ_OWN | — | — | ✓ | — |
| PAYMENT_RECORD | ✓ | ✓ | — | — |
| PAYMENT_METHOD_MANAGE | ✓ | — | — | — |
| COMPLAINT_CREATE_OWN | — | — | ✓ | — |
| COMPLAINT_READ_OWN | — | — | ✓ | — |
| COMPLAINT_READ_ALL / COMPLAINT_PROGRESS | ✓ | ✓ | — | — |
| COMPLAINT_CATEGORY_MANAGE | ✓ | — | — | — |
| MAINTENANCE_CREATE_OWN / READ_OWN | — | — | ✓ | — |
| MAINTENANCE_READ_ALL / PROGRESS | ✓ | ✓ | — | — |
| FACILITY_MANAGE | ✓ | — | — | — |
| FACILITY_READ | ✓ | ✓ | ✓ | ✓ |
| BOOKING_CREATE_OWN / READ_OWN / CANCEL_OWN | — | — | ✓ | — |
| BOOKING_READ_ALL / APPROVE | ✓ | ✓ | — | — |
| ANNOUNCEMENT_MANAGE / EVENT_MANAGE | ✓ | ✓ | — | — |
| ANNOUNCEMENT_READ / EVENT_READ | ✓ | ✓ | ✓ | ✓ |
| VISITOR_PREREG_CREATE_OWN / READ_OWN | — | — | ✓ | — |
| VISITOR_CHECKIN / CHECKOUT / READ_ONSITE | ✓ | ✓ | — | ✓ |
| NOTIFICATION_READ_OWN | ✓ | ✓ | ✓ | ✓ |
| ACTIVITY_LOG_READ | ✓ | — | — | — |

Super Admin is **not** in this grid: super-admin permissions (`TENANT_CREATE`, `TENANT_SUSPEND`, `TENANT_READ_ALL`, `PLATFORM_LOG_READ`) live outside tenant RBAC entirely (separate `super_admins` principal, separate `/api/admin/**` chain — 03_ARCHITECTURE §7.5).

---

## 9. Analysis-Level Risks Surfaced

| Risk | Treatment in blueprint |
|---|---|
| "Tenant" word collision (SaaS tenant vs renting resident) confuses every future contributor | Glossary in SRS §1.3; code uses `Tenant` (SaaS) vs `residentType=TENANT` only in the residents domain; UI copy says "community" for SaaS tenant |
| Own-record scoping (Residents) is app-layer only — RLS can't express it | Explicit service-layer predicate + dedicated authorisation tests per own-scoped endpoint (06_TESTING §5.3) |
| Booking double-slot race | DB partial unique index, not app checks (04_DATABASE §5) |
| Notification fan-out volume (bill run × residents) | Batch insert in one statement; still trivial at v1.0 scale |
| Guard device shares a browser at the gate | Short refresh TTL is global v1.0; per-role session policy deferred, noted in backlog |

~~~~


## SOURCE: projects/baiti/docs/blueprint/03_ARCHITECTURE.md

SHA256 of original: da09c1431cf3558b1e107bdcf1bc707486a5978db6cc1815ab9d508e17eece2a

~~~~text
# BAiTI — Architecture Design

> **Blueprint document 3 of 9** | Produced: 2026-07-07
> Every decision states its *why*. Sections 6 (tenancy) and 7 (auth) are normative — implementation agents must not improvise there. Corrections to the 2026-04-08 plan are marked **[FIX]**.

---

## 1. Architecture Style

**Modular monolith in a monorepo.** One Spring Boot deployable, packages-by-feature with enforced boundaries; one React SPA; one PostgreSQL cluster shared by all tenants (shared-schema, row-isolated).

**Why**: two part-time developers; a monolith maximises feature velocity and keeps transactions simple (tenant onboarding, bill+payment atomicity). Package-by-feature with ArchUnit-enforced interfaces keeps a future extraction path open without paying microservice tax now. Shared-schema multi-tenancy is the cheapest isolation model that still gets database-enforced guarantees via RLS; schema-per-tenant was rejected (migration fan-out, connection-pool fragmentation at 50 tenants).

```
baiti/  (monorepo)
├── backend/        Spring Boot 3.x · Java 17 · Maven · package root my.baiti
├── frontend/       React 18 · TypeScript · Vite · Tailwind
├── infra/          docker-compose (postgres:16 + pgadmin) · Dockerfiles
├── docs/           blueprint/ · adr/ · ai-context/ · audits/ · specs/ · plans/
└── .github/workflows/
```

## 2. Technology Stack (locked — CON-1)

| Concern | Choice | One-line why (full rationale: `meeting/02_STACK_RATIONALE.md`) |
|---|---|---|
| Backend | Spring Boot 3.x / Java 17 / Maven | Type safety across 25 relational tables; Spring Security maturity; hireability |
| DB | PostgreSQL 16 | **RLS is the reason** — DB-enforced tenant isolation; NUMERIC for money; UUID native |
| Migrations | Flyway | SQL-first, append-only history, Testcontainers-verifiable |
| ORM | Spring Data JPA / Hibernate 6 | `@TenantId` discriminator support (layer 2 of isolation) |
| AuthN/Z | Spring Security + JWT (HS256) + bcrypt(12) | Standard, method-level `@PreAuthorize` |
| Frontend | React 18 + TS + Vite | React Native path; OpenAPI-generated types kill contract drift |
| Server state | TanStack Query | cache/retry/invalidations for free |
| Client state | Zustand | auth/session + UI state, minimal boilerplate |
| Forms | React Hook Form + Zod | schema = validation = TS type |
| Styling | Tailwind + Headless UI | speed + accessible primitives |
| API contract | springdoc-openapi → `openapi-typescript` | backend is the single source of API truth |
| Tests | JUnit 5 + Mockito + Testcontainers · Vitest + RTL · Playwright (post-MVP) | real-Postgres integration tests; RLS is untestable on H2 |
| CI/CD | GitHub Actions · Docker | free tier, branch protection |

**Deliberately excluded** (revisit only with a written ADR): microservices, Kubernetes, GraphQL, Redux, message brokers, Firebase, MongoDB, Next.js/SSR.

## 3. Backend Layering

Per feature package: `Controller → Service → Repository → Entity` + `dto/` records. Idiom reference (canonical code shapes): `meeting/03_SPRINGBOOT_REFRESHER.md`.

Rules (ArchUnit tests in CI — Packet 03):
1. Controllers never touch repositories; controllers speak DTOs only, never entities.
2. Cross-package calls go through `*Service` interfaces; repositories are package-private.
3. Every `@Entity` under `my.baiti.(domain)` extends `TenantAwareBaseEntity` — except `Tenant` itself and `SuperAdmin`.
4. Only `my.baiti.security` may import JWT libraries; only `my.baiti.tenancy` may write `TenantContext`.
5. No `java.time.LocalDateTime` in entities — `Instant`/`OffsetDateTime` (UTC) only; formatting is a frontend concern (NFR-I18N-01).

`common` package: `TenantAwareBaseEntity` (id UUID, tenantId, createdAt, updatedAt, createdBy, updatedBy — JPA auditing), `ApiError` (RFC 7807 shape), global `@RestControllerAdvice`, pagination defaults.

## 4. API Strategy

- **REST/JSON under `/api/**`**; resource-per-table with workflow verbs as sub-resources (`POST /api/complaints/{id}/updates`, `POST /api/bookings/{id}/approval`). Kebab-case paths, camelCase JSON.
- **Errors**: RFC 7807 `application/problem+json` — `{type,title,status,detail,instance,errors:[{field,message}]}`. Validation ⇒ 400; missing permission ⇒ 403; wrong/foreign tenant resource ⇒ **404 always** (NFR-SEC-04); auth failures ⇒ 401; rate limit ⇒ 429; state-machine violations ⇒ 409.
- **Pagination**: Spring `Pageable` (`page`,`size`≤100,`sort`); responses wrap `{content,totalElements,totalPages,page,size}`.
- **Versioning**: none in the path for v1.0; the OpenAPI artifact is diffed in CI — breaking changes fail the build; `/api/v2` reserved as the escape hatch. Why: two clients we own, contract-generated types make drift loud already.
- **OpenAPI**: springdoc generates `/v3/api-docs`; a CI job commits the frozen `openapi.json` and regenerates `frontend/src/api/types.gen.ts` (hand-editing that file is forbidden — NFR-MNT-02).
- **IDs**: UUIDv4 everywhere; never sequential (business-size leak).

## 5. Frontend Architecture

Structure per `meeting/04_REACT_REFRESHER.md` §11 (canonical): `api/` (axios client + generated types), `stores/` (Zustand: auth, UI), `pages/` (route-level, code-split via `React.lazy`), `components/ui/` + per-domain components, `hooks/`, `lib/`.

- Server state only in TanStack Query (raw `useEffect` fetching is a review-rejection); client state only in Zustand; form state only in RHF.
- Route guard: `ProtectedRoute` + permission-aware `<Can permission="...">` helper reading the JWT claims from the auth store — UI hiding is convenience; the API remains the enforcement point (FR-RBAC-03).
- i18n: `react-i18next` initialised at scaffold time with `en` bundle; all copy through `t()` from the first screen (NFR-I18N-01).
- Accessibility: Headless UI primitives + the WCAG 2.1 AA checklist as PR gate (NFR-ACC-01).

## 6. Multi-Tenancy — Normative Design

### 6.1 Three independent layers

| Layer | Mechanism | Fails how |
|---|---|---|
| 1 · Identity | `tenantId` claim inside signed JWT; `TenantContextFilter` rejects (401) any mismatch between claim and slug/subdomain resolution | Forged/mismatched context never reaches services |
| 2 · Application | Hibernate 6 `@TenantId` on `TenantAwareBaseEntity.tenantId` + `CurrentTenantIdentifierResolver` reading `TenantContext` (ThreadLocal) — every JPA query auto-filtered, every insert auto-stamped | A forgotten WHERE clause is impossible for JPA paths |
| 3 · Database | PostgreSQL RLS policy on every domain table: `USING (tenant_id = current_setting('app.current_tenant', true)::uuid)` | Native SQL, JDBC, or a layer-2 bug still cannot cross tenants |

### 6.2 [FIX] Two database roles — RLS does not bind table owners

PostgreSQL RLS **does not apply to the table's owner** (nor superusers) unless forced. Therefore:

```sql
-- provisioned by infra (docker-compose init / prod bootstrap), not by Flyway itself
CREATE ROLE baiti_migrator LOGIN PASSWORD :mig_pw;  -- owns schema, runs Flyway
CREATE ROLE baiti_app      LOGIN PASSWORD :app_pw NOBYPASSRLS;  -- runtime datasource
GRANT USAGE ON SCHEMA public TO baiti_app;
-- per-table (in migrations): GRANT SELECT,INSERT,UPDATE,DELETE ... TO baiti_app;
ALTER TABLE <every domain table> ENABLE ROW LEVEL SECURITY;
ALTER TABLE <every domain table> FORCE ROW LEVEL SECURITY;   -- belt for owner paths too
```

Spring uses **two datasources by role**: Flyway runs as `baiti_migrator`; the Hikari runtime pool connects as `baiti_app`. An integration test asserts `current_user = 'baiti_app'` and that RLS denies an unscoped query (06_TESTING §5.2). Without this split, every RLS promise in the older planning docs was void.

### 6.3 [FIX] Propagating the tenant to the database — pool-safe

`SET LOCAL` is a no-op outside a transaction, so "an interceptor runs SET LOCAL" is not a design. Normative mechanism — **`TenantAwareDataSource`** (delegating wrapper around Hikari):

- `getConnection()` → if `TenantContext` holds a tenant: `SELECT set_config('app.current_tenant', '<uuid>', false)`; if empty: `RESET app.current_tenant`.
- Proxy `close()` → `RESET app.current_tenant` before returning the connection to the pool (no cross-request bleed).
- RLS policies read with `current_setting('app.current_tenant', true)` → returns NULL when unset → predicate false → **zero rows, fail closed** (FR-TEN-05).

`TenantContext` is set once by `TenantContextFilter` (after JWT auth) and cleared in `finally`. `@Async` side-effect listeners receive the tenantId explicitly inside the event payload — ThreadLocals do not cross thread pools.

### 6.4 Tenant resolution

`TenantResolver` interface, profile-selected: `HeaderTenantResolver` (`X-Tenant-Slug`, dev/test) and `SubdomainTenantResolver` (`{slug}.baiti.app`, prod — final domain TBD/D3). Resolution feeds login (which tenant's users table to check) and the layer-1 mismatch check on every authenticated call.

### 6.5 Global (non-tenant) data and the super-admin path

`tenants`, `super_admins`, `flyway_schema_history`, and role/permission **templates** are global tables — no tenant_id, no tenant-isolation policy. Super-admin endpoints (`/api/admin/**`) run with empty `TenantContext`; they may only touch global tables (ArchUnit: `my.baiti.tenancy.admin` may not import domain repositories). Tenant onboarding (UC-T1) writes tenant-scoped rows *before a tenant user exists*: the onboarding service runs its transaction on the **migrator-role datasource** deliberately and is the single annotated, code-reviewed exception (`@UsesPrivilegedDataSource`).

## 7. Security Architecture

### 7.1 AuthN flow
Stateless JWT per `meeting/03_SPRINGBOOT_REFRESHER.md` §6: CSRF off, sessions STATELESS, `JwtAuthenticationFilter` before username/password filter. Access token 15 min HS256 (`userId`,`tenantId`,`roles`,`permissions`,`jti`); secret ≥ 256-bit from env, rotation procedure documented in runbook.

### 7.2 Refresh tokens — rotation with reuse detection
`refresh_tokens` table (hashed token, family_id, user, tenant, expires_at, rotated_at, revoked_at). Refresh ⇒ old row marked rotated, new row same family. **Presenting a rotated token revokes the family** (stolen-token replay defence, FR-AUTH-03). Logout/deactivation revokes all user rows. Cleanup job purges expired rows.

### 7.3 AuthZ
Role → permissions resolved at login into JWT claims; `@PreAuthorize("hasAuthority('BILL_MANAGE')")` per endpoint from the matrix (02_SYSTEM_ANALYSIS §8). Own-record scoping (`*_OWN`) is a mandatory service-layer predicate (resident ↔ resource join) — tested per endpoint. Changing a role's permissions takes effect on next token issue (≤15 min lag accepted at v1.0; documented).

### 7.4 Token storage in the browser **[decision]**
Access token: **memory only** (non-persisted Zustand). Refresh token: **httpOnly Secure SameSite=Strict cookie** scoped to `/api/auth/refresh`; page load performs silent refresh to bootstrap. Why: localStorage tokens are one XSS from account takeover; this design caps exposure at 15 min. The refresh endpoint also accepts the token in the body (future mobile). CORS: explicit origin allowlist + credentials, dev `http://localhost:5173`.

### 7.5 Super-admin isolation
Separate `super_admins` table (D6): no tenant_id, distinct principal type, `/api/admin/**` security chain requires it. A tenant Admin can never escalate platform-wide; tenant user compromise cannot reach cross-tenant surface.

### 7.6 Boundary hardening
Bean Validation on every DTO; Zod mirrors client-side. File uploads: size/type allowlist (SRS §8.6), stored via `StorageService` with generated names — never user-supplied paths, never served with user-controlled content-type. Rate limiting: bucket4j on `/api/auth/**` (per IP + per tenant/email). Security headers via Spring defaults + CSP for the SPA host. Actuator: `health` public (probe), everything else authenticated.

## 8. Configuration Management

Profiles: `dev` (compose DB, header resolver, seeds V900+), `test` (Testcontainers), `prod` (env-only secrets, subdomain resolver). `ddl-auto: validate` always — Flyway owns schema.

**Environment variable inventory** (contract for `.env.example`, Packet 02):

| Variable | Purpose |
|---|---|
| `DB_URL` | JDBC URL |
| `DB_APP_USER` / `DB_APP_PASSWORD` | runtime pool (`baiti_app`) |
| `DB_MIGRATOR_USER` / `DB_MIGRATOR_PASSWORD` | Flyway (`baiti_migrator`) |
| `JWT_SECRET` | ≥256-bit; never defaulted in prod |
| `JWT_ACCESS_TTL` / `JWT_REFRESH_TTL` | `15m` / `7d` defaults |
| `CORS_ALLOWED_ORIGINS` | comma list |
| `STORAGE_ROOT` (dev) / `S3_*` (prod, later) | StorageService backend |
| `RATE_LIMIT_LOGIN_PER_MINUTE` | default 5 |
| `APP_BASE_DOMAIN` | subdomain resolver (prod) |
| `VITE_API_URL` / `VITE_TENANT_SLUG` | frontend dev |

## 9. Logging & Observability

Structured JSON (Logback encoder) with MDC: `requestId` (generated per request, echoed as `X-Request-Id`), `tenantId`, `userId`. Never log: passwords, tokens, full personal data (NFR-CMP-01). Levels: business events INFO, validation noise DEBUG, listener failures ERROR. Actuator + Micrometer → Prometheus registry; dashboards: p95 latency per endpoint, error rate, Hikari pool saturation, login failures per tenant (abuse signal). Correlation of a user complaint → requestId → full trace must take < 2 min (runbook drill).

## 10. Caching & Async

**v1.0: no cache layers.** Correctness first; the data is small and RLS makes cross-tenant cache-key mistakes dangerous. If profiling later shows hot spots, first candidate is a Caffeine cache on role→permission template lookups — keyed by tenantId, short TTL, with an ADR.
**Async**: in-process Spring events + `@Async` listeners (audit, notifications) with a bounded executor; failures logged, never propagated (FR-AUD-03). No broker at this scale; if delivery guarantees ever matter (email/SMS), introduce a transactional outbox table first, broker last.

## 11. Scalability Path (documented, not built)

1. v1.0: single app instance + single Postgres. Stateless app ⇒ horizontal scale is a replica-count change behind the platform LB (JWT, no sticky sessions).
2. Read pressure → Postgres read replica for dashboards/reports.
3. `activity_logs`/`notifications` growth → monthly partitioning (04_DATABASE §8) + retention jobs.
4. Big tenant skew → RLS design already permits per-tenant `pg_stat` inspection; extraction to dedicated DB is a data migration, not a code rewrite (connection routing by tenant slug at the `TenantAwareDataSource` seam).

## 12. Deployment Strategy & Target Matrix (decision D3 pending — architecture is target-agnostic)

Artifacts: two images (`backend`: JRE-17 multi-stage; `frontend`: static build served by nginx or the platform CDN) + managed/containerised Postgres 16.

| Option | Monthly ≈ | Managed PG | SG region | Fit |
|---|---|---|---|---|
| **Fly.io** (recommended) | ~US$5–10 | via fly-postgres/Neon | **Yes (sin)** | Best latency to MY; Dockerfile-native |
| Railway | ~US$5–20 | Yes | US/EU only today | Best DX for staging |
| Render | free–US$14 | Yes | SG absent; closest US-West | Free-tier demos |
| VPS (Hetzner/DO) + compose | ~US$6–12 | self-managed | DO has SGP | Cheapest; you own backups/patching |

Pipeline (Plan §7.3–7.5 adopted): CI on PR (backend: `mvn verify` + Testcontainers + OWASP-check + JaCoCo gate; frontend: lint/typecheck/test/build/audit) → merge to `dev` auto-deploys dev env → staging by manual approval → prod by manual approval + checklist + retained previous image tag. **Rollback**: redeploy previous tag; DB is forward-fix only (no Flyway undo) with pre-deploy backup; deploy checklist includes "does this migration break the previous app version?" (expand-migrate-contract discipline for column changes).

## 13. Disaster Recovery

Nightly `pg_dump` (custom format) to off-site object storage, 30-day retention; RPO ≤ 24 h / RTO ≤ 4 h (NFR-REL-02). **Restore rehearsal is a go-live gate**: restore latest dump into a fresh container, run smoke suite, record evidence in `docs/ai-context/06_TESTING_EVIDENCE/`. Post-v1.0: WAL archiving/PITR shrinks RPO to minutes. Secrets escrow: JWT secret + DB passwords in the collaborators' shared password manager; losing the JWT secret = global logout (acceptable), losing DB creds = platform-console reset (documented in runbook).

## 14. Future Extensibility (kept-open doors)

| Future | Kept open by |
|---|---|
| React Native app | JWT + REST + generated types; auth/api/hooks layers port as-is; refresh-in-body path (§7.4) |
| Payment gateway | Immutable payments + method FK + receipt_no already gateway-shaped; add `finance.gateway` sub-package + webhook endpoint |
| Email/SMS | `NotificationChannel` interface; outbox pattern noted (§10) |
| BM language | react-i18next from day 1; add `ms` bundle |
| Tenant plan tiers | `tenants` table takes a `plan` column later; no code assumes "all features for all tenants" — permission templates are per-tenant already |
| Extraction to services | package-by-feature + interface-only cross-calls + ArchUnit-verified boundaries |

## 15. ADR Index (to be written as short records during bootstrap — Packet 01)

| ADR | Decision captured | Source |
|---|---|---|
| 0001 | Naming: BAiTI, folder/repo/package/class | launch prompt + 00_INVENTORY §3.5 |
| 0002 | Monolith, monorepo, package-by-feature | §1 |
| 0003 | Shared-schema multi-tenancy; three layers; dual DB roles; FORCE RLS | §6 |
| 0004 | JWT + rotating refresh with reuse detection; browser token storage | §7 |
| 0005 | Schema corrections from PDF (typos, payments FK, count=25) | 00_INVENTORY §3, 04_DATABASE |
| 0006 | Money = NUMERIC/BigDecimal, MYR-only + currency column | SRS D4 |
| 0007 | No cache, no broker at v1.0; outbox-first escalation rule | §10 |
| 0008 | Deployment target | D3 — pending |

~~~~


## SOURCE: projects/baiti/docs/blueprint/04_DATABASE_DESIGN.md

SHA256 of original: a6c8e06207b7e6bda59915f44512acc074f11521d238b754673d102fd2418864

~~~~text
# BAiTI — Database Design

> **Blueprint document 4 of 9** | Produced: 2026-07-07
> **Normative.** This document — not the PDF, not the 2026-04-08 plan — is the DDL source for migrations. It incorporates every correction from `00_REPOSITORY_INVENTORY.md §3` and fixes the migration-ordering defect. PDF column fidelity is preserved unless a row in §9 says otherwise.

---

## 1. Design Rules (apply to every table unless marked global)

1. **PK**: `id UUID PRIMARY KEY DEFAULT gen_random_uuid()` (built into PG ≥13 — no extension needed).
2. **Tenancy**: `tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT` on every tenant-scoped table, including pivots.
3. **Audit columns**: `created_at TIMESTAMPTZ NOT NULL DEFAULT now()`, `updated_at TIMESTAMPTZ NOT NULL DEFAULT now()`, `created_by UUID NULL`, `updated_by UUID NULL`. `created_by/updated_by` are **plain UUIDs, deliberately not FKs** — they are audit stamps, not relations; this also removes migration-order coupling to `users`. Domain-meaningful user references (`posted_by`, `requested_by`, `updated_by` on complaint_updates, `approved_by`) **are** real FKs.
4. **Time**: `TIMESTAMPTZ` only, UTC. Calendar concepts (`billing_month`, `due_date`, `booking_date`, `visit_date`) are `DATE`.
5. **Money**: `NUMERIC(12,2)` + `currency CHAR(3) DEFAULT 'MYR'`. Floats are forbidden schema-wide.
6. **Enums**: `TEXT` + `CHECK (col IN (...))`, mapped `@Enumerated(EnumType.STRING)`. Why not native PG enums: adding values later is one `ALTER TABLE … DROP/ADD CONSTRAINT` in a new migration instead of `ALTER TYPE` gymnastics, and JPA mapping stays trivial.
7. **Text**: `TEXT` everywhere (PG has no perf penalty); `CITEXT` for emails and tenant slugs (case-insensitive uniqueness).
8. **FK deletes**: `ON DELETE RESTRICT` everywhere except `roles_permissions` (CASCADE from either side — pure pivot). Business "deletion" is a status change; hard deletes are for admin-corrected mistakes only.
9. **Uniqueness is always tenant-scoped**: `UNIQUE (tenant_id, …)` — never global uniques on domain data.
10. **Every FK column gets an index** (PostgreSQL does not auto-index FK columns); composite indexes lead with `tenant_id`.

## 2. Relation Inventory — 26 relations

| Kind | Tables | Count |
|---|---|---|
| Platform-global (no tenant_id, no tenant RLS) | `tenants`, `super_admins` | 2 |
| Tenant-scoped domain | `users`, `roles`, `permissions`, `roles_permissions`, `refresh_tokens`, `blocks`, `units`, `residents`, `family_members`, `payment_methods`, `bills`, `payments`, `complaint_categories`, `complaints`, `complaint_updates`, `maintenance_requests`, `facilities`, `facility_bookings`, `announcements`, `events`, `visitors`, `visitor_pre_registrations`, `notifications`, `activity_logs` | 24 |

Count reconciliation: 23 PDF tables (the "22" in older docs was a miscount) + `tenants` + `refresh_tokens` + `super_admins` (decision D6) = 26. **Role/permission templates are code, not tables** — a `PermissionCatalog` enum + default role-grant map in `my.baiti.people`, copied into tenant-scoped rows at onboarding by `TenantOnboardingService`, and idempotently synced per tenant at startup when a release adds permissions. Why: the catalog must match `@PreAuthorize` string constants anyway — keeping it in code makes drift a compile error, and it eliminates three global tables plus their RLS exceptions.

## 3. ERD (corrected, compact)

```mermaid
erDiagram
  tenants ||--o{ users : ""
  tenants ||--o{ blocks : ""
  roles ||--o{ users : "role_id"
  roles ||--o{ roles_permissions : ""
  permissions ||--o{ roles_permissions : ""
  users ||--o{ refresh_tokens : ""
  users |o--o{ residents : "user_id (nullable)"
  blocks ||--o{ units : ""
  units ||--o{ residents : ""
  residents ||--o{ family_members : ""
  units ||--o{ bills : ""
  bills ||--o{ payments : ""
  residents ||--o{ payments : ""
  payment_methods ||--o{ payments : "payment_method_id [FIX]"
  complaint_categories ||--o{ complaints : ""
  residents ||--o{ complaints : ""
  units ||--o{ complaints : ""
  complaints ||--o{ complaint_updates : ""
  users ||--o{ complaint_updates : "updated_by"
  units ||--o{ maintenance_requests : ""
  users ||--o{ maintenance_requests : "requested_by"
  facilities ||--o{ facility_bookings : ""
  residents ||--o{ facility_bookings : ""
  users ||--o{ announcements : "posted_by"
  users ||--o{ events : "created_by"
  residents ||--o{ visitors : "host"
  residents ||--o{ visitor_pre_registrations : ""
  visitor_pre_registrations |o--o{ visitors : "pre_registration_id"
  users ||--o{ notifications : ""
  users |o--o{ activity_logs : "nullable"
```
(Every tenant-scoped entity also has `tenant_id → tenants`; omitted above for readability.)

## 4. Table Specifications

Base columns (§1.1–1.3) are implied on every table below and not repeated. `⊕idx` = secondary index.

### 4.1 Platform-global

**tenants** — `slug CITEXT NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9-]{3,50}$')` · `name TEXT NOT NULL` · `status TEXT NOT NULL DEFAULT 'ACTIVE' CHECK (ACTIVE|SUSPENDED)`. No tenant_id. RLS: enabled with a **deny-all default** (no policy for `baiti_app` beyond `SELECT` of own row via `id = current_setting('app.current_tenant',true)::uuid`); super-admin operations use the privileged path (03_ARCHITECTURE §6.5).

**super_admins** — `email CITEXT NOT NULL UNIQUE` · `name TEXT NOT NULL` · `password_hash TEXT NOT NULL` · `status TEXT NOT NULL DEFAULT 'ACTIVE'` · `last_login_at TIMESTAMPTZ`. Why a separate table (D6 locked): tenant `users` participate in tenant RLS and tenant RBAC; mixing platform operators in would demand NULL-tenant exceptions in every policy — a standing foot-gun.

### 4.2 People & access (tenant-scoped)

**permissions** — `code TEXT NOT NULL` (machine name, e.g. `BILL_MANAGE`; renamed from PDF `name`) · `module TEXT NOT NULL` · `description TEXT` · `UNIQUE (tenant_id, code)`.

**roles** — `name TEXT NOT NULL` · `description TEXT` · `is_system BOOLEAN NOT NULL DEFAULT false` (seeded Admin/Manager/Resident/Guard roles are undeletable) · `UNIQUE (tenant_id, name)`.

**roles_permissions** — `role_id UUID NOT NULL REFERENCES roles ON DELETE CASCADE` · `permission_id UUID NOT NULL REFERENCES permissions ON DELETE CASCADE` · `tenant_id` (required for RLS even on pivots) · `PRIMARY KEY (role_id, permission_id)` ⊕idx (permission_id). PDF's `premission_id` typo corrected.

**users** — `name TEXT NOT NULL` · `email CITEXT NOT NULL` · `password_hash TEXT NOT NULL` (renamed from PDF `password`) · `role_id UUID NOT NULL REFERENCES roles ON DELETE RESTRICT` · `status TEXT NOT NULL DEFAULT 'ACTIVE' CHECK (ACTIVE|INACTIVE)` · `must_change_password BOOLEAN NOT NULL DEFAULT false` · `last_login_at TIMESTAMPTZ` · `UNIQUE (tenant_id, email)` ⊕idx (role_id). Single role per user preserved from PDF (ASM-5; escape path = introduce `users_roles` pivot, drop `role_id`, one data migration).

**refresh_tokens** — `user_id UUID NOT NULL REFERENCES users ON DELETE CASCADE` · `token_hash TEXT NOT NULL UNIQUE` (SHA-256 of the opaque token; raw token never stored) · `family_id UUID NOT NULL` · `expires_at TIMESTAMPTZ NOT NULL` · `rotated_at TIMESTAMPTZ` · `revoked_at TIMESTAMPTZ` ⊕idx (user_id), (family_id), (expires_at) for purge job. **[FIX] Created before the RLS migration**, unlike the old V28 plan.

### 4.3 Property

**blocks** — `name TEXT NOT NULL` · `description TEXT` · `UNIQUE (tenant_id, name)`. (PDF `block`/`Name` → plural table, lowercase columns.)

**units** — `block_id UUID NOT NULL REFERENCES blocks ON DELETE RESTRICT` · `unit_no TEXT NOT NULL` · `type TEXT` · `floor_no TEXT` (TEXT not INT: floors "G", "M", "3A" exist; PDF `Floor_no` case fixed) · `status TEXT NOT NULL DEFAULT 'VACANT' CHECK (OCCUPIED|VACANT)` · `UNIQUE (tenant_id, block_id, unit_no)` ⊕idx (block_id).

### 4.4 Residency

**residents** — `user_id UUID NULL REFERENCES users ON DELETE RESTRICT` (nullable: record can precede portal account, FR-RES-01) · `unit_id UUID NOT NULL REFERENCES units ON DELETE RESTRICT` · `name TEXT NOT NULL` · `phone TEXT` · `email CITEXT` · `resident_type TEXT NOT NULL CHECK (OWNER|TENANT)` (PDF "Owner/Type" corrected; see SRS §1.3 for the tenant-word disambiguation) · `status TEXT NOT NULL DEFAULT 'ACTIVE' CHECK (ACTIVE|MOVED_OUT)` ⊕idx (unit_id), (user_id) · partial unique `UNIQUE (tenant_id, user_id) WHERE user_id IS NOT NULL AND status = 'ACTIVE'` (one active residency per portal account, FR-RES-02).

**family_members** — `resident_id UUID NOT NULL REFERENCES residents ON DELETE CASCADE` · `name TEXT NOT NULL` · `relationship TEXT` · `age SMALLINT CHECK (age BETWEEN 0 AND 150)` (PDF fidelity; known caveat: age goes stale — v1.x may add `date_of_birth` and derive) · `contact_no TEXT` ⊕idx (resident_id).

### 4.5 Finance

**payment_methods** — `name TEXT NOT NULL` (renamed from PDF `method_name` for schema-wide consistency) · `description TEXT` · `is_active BOOLEAN NOT NULL DEFAULT true` · `UNIQUE (tenant_id, name)`.

**bills** — `unit_id UUID NOT NULL REFERENCES units ON DELETE RESTRICT` · `billing_month DATE NOT NULL` (convention: first day of month; CHECK `date_trunc('month',billing_month) = billing_month`) · `bill_type TEXT NOT NULL DEFAULT 'MAINTENANCE_FEE'` (reserved enum, SRS §8.4) · `description TEXT` · `amount NUMERIC(12,2) NOT NULL CHECK (amount > 0)` · `currency CHAR(3) NOT NULL DEFAULT 'MYR'` · `status TEXT NOT NULL DEFAULT 'UNPAID' CHECK (UNPAID|PAID|OVERDUE|CANCELLED)` · `due_date DATE NOT NULL` · `cancelled_reason TEXT` · `UNIQUE (tenant_id, unit_id, billing_month, bill_type)` (FR-FIN-01 duplicate guard) ⊕idx (unit_id), (tenant_id, status), (tenant_id, due_date) WHERE status = 'UNPAID' (overdue job). Table renamed from PDF `bilings`.

**payments** — `bill_id UUID NOT NULL REFERENCES bills ON DELETE RESTRICT` · `resident_id UUID NOT NULL REFERENCES residents ON DELETE RESTRICT` · `amount_paid NUMERIC(12,2) NOT NULL CHECK (amount_paid > 0)` · `payment_method_id UUID NOT NULL REFERENCES payment_methods ON DELETE RESTRICT` (**[FIX] normalized** — PDF had free-text `payment_method` beside an unused `payment_methods` table) · `receipt_no TEXT` · `proof_file TEXT` (StorageService key, not a path) · `paid_at TIMESTAMPTZ NOT NULL DEFAULT now()` ⊕idx (bill_id), (resident_id). **Append-only**: no UPDATE/DELETE endpoints; corrections are compensating rows (02_SYSTEM_ANALYSIS §4.3). Bill-balance invariant (Σ payments ≤ bill.amount) is enforced in the service inside the same transaction with the bill row locked (`SELECT … FOR UPDATE`) — a DB trigger was considered and rejected (logic split across layers hurts testability; the lock closes the race).

### 4.6 Complaints & maintenance

**complaint_categories** — `name TEXT NOT NULL` · `description TEXT` · `UNIQUE (tenant_id, name)`.

**complaints** — `resident_id UUID NOT NULL REFERENCES residents` · `unit_id UUID NOT NULL REFERENCES units` · `category_id UUID NOT NULL REFERENCES complaint_categories ON DELETE RESTRICT` · `title TEXT NOT NULL` · `description TEXT NOT NULL` · `status TEXT NOT NULL DEFAULT 'OPEN' CHECK (OPEN|IN_PROGRESS|RESOLVED|CLOSED|REJECTED)` · `submitted_at TIMESTAMPTZ NOT NULL DEFAULT now()` (PDF `submitted at` fixed) ⊕idx (resident_id), (tenant_id, status), (category_id).

**complaint_updates** — `complaint_id UUID NOT NULL REFERENCES complaints ON DELETE RESTRICT` · `updated_by UUID NOT NULL REFERENCES users` · `message TEXT NOT NULL` · `status TEXT NOT NULL` (resulting status; same CHECK as complaints) ⊕idx (complaint_id). PDF `update_at` folded into base `created_at`. Table renamed from `complaints_updates`.

**maintenance_requests** — `unit_id UUID NOT NULL REFERENCES units` · `requested_by UUID NOT NULL REFERENCES users` · `description TEXT NOT NULL` · `priority TEXT NOT NULL DEFAULT 'MEDIUM' CHECK (LOW|MEDIUM|HIGH|URGENT)` · `status TEXT NOT NULL DEFAULT 'PENDING' CHECK (PENDING|APPROVED|IN_PROGRESS|COMPLETED|REJECTED)` ⊕idx (unit_id), (tenant_id, status, priority).

### 4.7 Facilities, community, visitors (v1.x tables — created with the rest; features later)

**facilities** — `name TEXT NOT NULL` · `location TEXT` · `capacity INTEGER CHECK (capacity > 0)` · `rules TEXT` · `status TEXT NOT NULL DEFAULT 'AVAILABLE' CHECK (AVAILABLE|MAINTENANCE|CLOSED)` · `UNIQUE (tenant_id, name)`.

**facility_bookings** — `facility_id UUID NOT NULL REFERENCES facilities` · `resident_id UUID NOT NULL REFERENCES residents` · `booking_date DATE NOT NULL` · `time_slot TEXT NOT NULL` (label "08:00-10:00"; a slots table is deliberate v2 normalization) · `status TEXT NOT NULL DEFAULT 'PENDING' CHECK (PENDING|APPROVED|REJECTED|CANCELLED)` · `approved_by UUID NULL REFERENCES users` ⊕idx (resident_id) · **partial unique** `UNIQUE (tenant_id, facility_id, booking_date, time_slot) WHERE status IN ('PENDING','APPROVED')` — the DB, not the app, kills double-booking races (FR-FAC-02).

**announcements** — `title TEXT NOT NULL` (PDF `tittle`) · `content TEXT NOT NULL` · `posted_by UUID NOT NULL REFERENCES users` · `attachment TEXT` · `target_audience TEXT NOT NULL DEFAULT 'ALL' CHECK (ALL|OWNERS|TENANTS)` · `posted_at TIMESTAMPTZ NOT NULL DEFAULT now()` ⊕idx (tenant_id, posted_at DESC).

**events** — `title TEXT NOT NULL` (PDF `tittle`) · `start_date TIMESTAMPTZ NOT NULL` · `end_date TIMESTAMPTZ NOT NULL` · `location TEXT` (PDF `loacation`) · `description TEXT` · `created_by UUID NOT NULL REFERENCES users` · CHECK `end_date >= start_date` ⊕idx (tenant_id, start_date).

**visitors** — `resident_id UUID NOT NULL REFERENCES residents` (host) · `pre_registration_id UUID NULL REFERENCES visitor_pre_registrations` (design addition: links gate check-in to its pre-reg) · `name TEXT NOT NULL` · `vehicle_no TEXT` · `visit_reason TEXT` · `entry_time TIMESTAMPTZ` · `exit_time TIMESTAMPTZ` · `status TEXT NOT NULL DEFAULT 'CHECKED_IN' CHECK (CHECKED_IN|CHECKED_OUT)` · CHECK `exit_time IS NULL OR (entry_time IS NOT NULL AND exit_time >= entry_time)` ⊕idx (resident_id) · partial idx `(tenant_id) WHERE exit_time IS NULL` (on-site list).

**visitor_pre_registrations** — `resident_id UUID NOT NULL REFERENCES residents` · `visitor_name TEXT NOT NULL` · `visit_date DATE NOT NULL` · `approval_code TEXT NOT NULL` · `status TEXT NOT NULL DEFAULT 'PENDING' CHECK (PENDING|USED|EXPIRED|CANCELLED)` · `UNIQUE (tenant_id, approval_code)` ⊕idx (resident_id), (tenant_id, visit_date).

### 4.8 System

**notifications** — `user_id UUID NOT NULL REFERENCES users ON DELETE CASCADE` · `title TEXT NOT NULL` · `message TEXT NOT NULL` (PDF `messaage`; table renamed from singular `notification`) · `is_read BOOLEAN NOT NULL DEFAULT false` ⊕idx (user_id, is_read).

**activity_logs** — `user_id UUID NULL` (plain UUID, no FK — survives user hard-delete; NULL for anonymous events like failed logins) · `action TEXT NOT NULL` (catalogued constants: `LOGIN_SUCCESS`, `BILL_CREATED`, …) · `detail JSONB` (design addition: structured context — entity id, before/after summary) · `ip_address INET` · append-only (FR-AUD-02; no update/delete via app; `baiti_app` gets no UPDATE/DELETE grant on this table) ⊕idx (tenant_id, created_at DESC), (tenant_id, user_id).

## 5. Row-Level Security (normative DDL pattern)

Applied to all 24 tenant-scoped tables in the RLS migration (V28):

```sql
ALTER TABLE {t} ENABLE ROW LEVEL SECURITY;
ALTER TABLE {t} FORCE ROW LEVEL SECURITY;          -- binds even the owner
CREATE POLICY tenant_isolation ON {t}
  USING (tenant_id = current_setting('app.current_tenant', true)::uuid)
  WITH CHECK (tenant_id = current_setting('app.current_tenant', true)::uuid);
```

- `current_setting(…, true)` returns NULL when the GUC is unset → predicate is not-true → **zero rows / insert rejected: fail closed** (FR-TEN-05).
- `WITH CHECK` blocks writing rows *into* another tenant, not just reading.
- Runtime role `baiti_app` is `NOBYPASSRLS`; Flyway runs as `baiti_migrator` (03_ARCHITECTURE §6.2). Grants: `V1` sets `ALTER DEFAULT PRIVILEGES … GRANT SELECT,INSERT,UPDATE,DELETE ON TABLES TO baiti_app`, then the RLS migration **revokes** UPDATE/DELETE on `activity_logs` and `payments` (append-only enforcement in the grant layer too).
- `tenants`: RLS enabled with a narrow self-row SELECT policy (§4.1). `super_admins`: RLS enabled, **no policy for `baiti_app` at all** — invisible to the runtime role; only the privileged onboarding/admin datasource (migrator role) touches it.

## 6. Migration Sequence — corrected (supersedes plan §5.4 and §8)

Ordering rules that fixed the old defects: *(a)* every table exists before the RLS migration; *(b)* FK targets always earlier; *(c)* people before property is not required (audit stamps are not FKs — §1.3); *(d)* seeds are not migrations.

| V | File | Contents |
|---|---|---|
| V1 | `V1__baseline_extensions_and_grants.sql` | `CREATE EXTENSION IF NOT EXISTS citext;` default privileges for `baiti_app` (roles themselves are created by infra bootstrap, never by Flyway — no passwords in migrations) |
| V2 | `V2__tenants.sql` | tenants |
| V3 | `V3__super_admins.sql` | super_admins |
| V4–V7 | permissions, roles, roles_permissions, users | RBAC core |
| V8 | refresh_tokens | **[moved before RLS]** |
| V9–V10 | blocks, units | property |
| V11–V12 | residents, family_members | residency |
| V13–V15 | payment_methods, bills, payments | finance |
| V16–V18 | complaint_categories, complaints, complaint_updates | complaints |
| V19 | maintenance_requests | |
| V20–V21 | facilities, facility_bookings | |
| V22–V23 | announcements, events | |
| V24–V25 | `visitor_pre_registrations` (V24), then `visitors` (V25) | pre-registrations first — `visitors.pre_registration_id` FKs it |
| V26–V27 | notifications, activity_logs | system |
| V28 | `V28__enable_rls.sql` | §5 pattern × 24 tables + tenants/super_admins policies + append-only grant revokes |

**Seeding**: no seed migrations. Dev data comes from `DevDataInitializer` (`@Profile("dev")`, idempotent by slug) which calls the real `TenantOnboardingService` to create **two synthetic tenants** (isolation testing needs ≥2; PDPA-safe fictional data per `docs/ai-context/04_DATABASE_STATE/seeders_status.md`). Why not SQL seeds: onboarding logic (role copies, admin user, must-change flag) lives in the service; a SQL twin would drift.

**Discipline**: applied migrations are immutable (checksum); fixes are new versions; `ddl-auto: validate` guards drift; column changes on live systems follow expand-migrate-contract; the Testcontainers migration test (all migrations on empty PG16 + RLS smoke) is the first CI gate (06_TESTING §5.1).

## 7. Integrity Summary (beyond FKs)

| Invariant | Enforced by |
|---|---|
| No cross-tenant row visible/writable | RLS USING + WITH CHECK (×24) |
| One bill per unit/month/type | unique (bills) |
| Σ payments ≤ bill amount | service tx + `FOR UPDATE` on bill |
| No double-booking | partial unique (facility_bookings) |
| One active residency per user account | partial unique (residents) |
| Email unique per tenant (case-insensitive) | CITEXT + unique (users) |
| Approval code unique, single-use | unique (pre_registrations) + status transition |
| State machines (complaint/maintenance/booking/bill) | service-layer transition guards + CHECK enums; invalid target ⇒ 409 |
| Audit log immutable | no endpoints + grant revoke |
| Money positive, months normalized, event/visit time sanity | CHECK constraints |

## 8. Volume & Scalability Notes

Assumed v1.0 ceiling (ASM-3): 50 tenants × 2 000 units → bills ≈ 1.2 M rows/yr; activity_logs is the only unbounded-fast table (est. < 5 M/yr). Plan: all indexes above fit RAM at this scale, no partitioning at v1.0; **when** activity_logs > ~5 M rows → monthly range partitioning + 12-month retention job + BRIN on created_at (documented trigger, not built now). RLS adds one indexed predicate per query — composite indexes lead with tenant_id so the planner hits them directly. Per-tenant extraction path if a whale tenant appears: 03_ARCHITECTURE §11.4.

## 9. Deviation Register (vs the PDF — the complete list; supersedes all earlier partial lists)

| # | PDF | Blueprint | Class |
|---|---|---|---|
| 1 | `bilings` table | `bills` | typo+rename |
| 2 | `complaints_updates` | `complaint_updates` | rename |
| 3 | `block`, `notification` (singular) | `blocks`, `notifications` | rename |
| 4 | `tittle` ×2, `loacation`, `messaage`, `premission_id`, `submitted at`, `update_at`, `Floor_no`, `Id/Name/Description` casing | corrected spellings, snake_case | typo |
| 5 | `resident_type (Owner/Type)` | `OWNER \| TENANT` | typo |
| 6 | `payments.payment_method` free text | `payment_method_id` FK | normalization |
| 7 | `users.password` | `password_hash` | security clarity |
| 8 | `payment_methods.method_name` | `name` | consistency |
| 9 | `permissions.name` | `code` | machine-name clarity |
| 10 | — (absent) | `tenants`, `super_admins`, `refresh_tokens`, `visitors.pre_registration_id`, `bills.bill_type/currency/cancelled_reason`, `activity_logs.detail JSONB`, `is_active`/`is_system`/`must_change_password` flags, base audit columns | additions |
| 11 | no RLS/indexes/uniques in PDF | §5, §4 per-table | additions |

Every implementation packet that touches schema references this table; replicating a PDF spelling is a review-rejection (`docs/ai-context/01_CURRENT_STATUS.md` Do-Not-Repeat list).

~~~~


## SOURCE: projects/baiti/docs/blueprint/05_QUALITY_ATTRIBUTES.md

SHA256 of original: bb041731ed9e1138ec18752843561c26e9d34b395f4c8f487cc6df709dbc9118

~~~~text
# BAiTI — Quality Attributes Plan

> **Blueprint document 5 of 9** | Produced: 2026-07-07
> For each attribute: the target, how the architecture achieves it, and how it is *measured* — an unmeasured quality target is a wish. NFR IDs refer to `01_SRS.md §5`.

---

## 1. Performance (NFR-PERF)

| Budget | Target | Measured by |
|---|---|---|
| API p95 (CRUD reads) | < 200 ms | Micrometer timers per endpoint; Prometheus |
| API p95 (writes incl. side-effects) | < 400 ms | same |
| DB query | < 50 ms each; no N+1 | `show-sql` review in dev; Hibernate statistics in perf test |
| Frontend FCP / TTI | < 3 s / < 5 s on 10 Mbps | Lighthouse CI budget per PR (post-frontend-scaffold) |
| Bundle | < 250 KB gz initial route | `vite build` size report in CI |

How the design gets there: pagination capped at 100 everywhere; FK+tenant-leading indexes (04 §1.10); `JOIN FETCH` or entity-graph on known list screens (complaint list + category + resident) to kill N+1; async side-effects off the request path (02 §6.2); code-split routes; TanStack Query caching with 60 s staleTime default. **Rule: no speculative optimization** — any cache/denormalization beyond this list needs a profiler trace attached to its PR.

## 2. Scalability (NFR-PERF/ASM-3)

Designed ceiling v1.0: 50 tenants / 20 k units / ~100 concurrent users — single app node + single PG comfortably. Growth levers in order (03 §11): replicas of the stateless app → PG read replica → partition `activity_logs`+`notifications` → whale-tenant DB extraction at the `TenantAwareDataSource` seam. Each lever is documented, none pre-built. Load test at M5 (06_TESTING §7) validates the ceiling before go-live.

## 3. Security (NFR-SEC) — threat model (STRIDE × main assets)

Assets: A1 tenant domain data · A2 credentials/tokens · A3 financial records · A4 uploaded files · A5 audit log · A6 platform (super-admin) plane.

| Threat | Vector | Mitigation (layer) |
|---|---|---|
| **S**poofing | Forged JWT | HS256 ≥256-bit secret, env-only; 15-min TTL; signature verified every request |
| | Stolen refresh token replay | rotation + family reuse-detection (03 §7.2); token stored hashed |
| | Login brute force | bucket4j per-IP + per-(tenant,email) (FR-AUTH-06); generic 401s (FR-AUTH-05) |
| **T**ampering | Cross-tenant write | RLS `WITH CHECK` (04 §5) + Hibernate `@TenantId` stamp + JWT claim match |
| | Payment/bill mutation | payments append-only (grants revoked at DB); state machine guards; `FOR UPDATE` balance invariant |
| | Malicious upload (path traversal, disguised type) | StorageService generates keys; extension+MIME allowlist; 5 MB cap; never user-controlled paths/content-type |
| **R**epudiation | "I never approved that" | activity_logs append-only w/ user, IP, JSONB detail (FR-AUD-01/02); complaint_updates trail |
| **I**nformation disclosure | Cross-tenant read | the three-layer core: JWT → @TenantId → RLS FORCE + NOBYPASSRLS app role |
| | Existence oracle | foreign-tenant resource ⇒ 404 always (NFR-SEC-04); login/tenant errors generic |
| | Secrets in repo/logs | `.env.example` only; secret-scanning pre-commit hook; log redaction rules (03 §9); JWT never logged |
| | PII leak (PDPA) | synthetic seeds/fixtures only; no personal data in logs; Guard sees name+unit only (SRS §8.5) |
| **D**enial of service | Auth-endpoint floods | rate limits; PaaS-level protections; pool sized & monitored (Hikari metrics) |
| | Expensive queries | pagination caps; statement timeout (`statement_timeout=5s` on app role) |
| **E**levation | Resident → staff permissions | method-level `@PreAuthorize` from the matrix (02 §8) — UI hiding is never the control |
| | Tenant admin → platform | separate `super_admins` principal + separate filter chain (03 §7.5); tenant RBAC cannot express platform perms |
| | SQL injection → RLS bypass attempt | JPA parameter binding everywhere; even raw SQL stays inside RLS (`FORCE`, NOBYPASSRLS) |

**OWASP Top-10 mapping** lives with the checklist in 06_TESTING §8 (security test plan). **Secrets management**: env vars only; shared password manager for the two collaborators; rotation runbook (JWT secret rotation = deliberate global logout). **Dependency hygiene**: OWASP Dependency-Check + `npm audit` fail CI at high/critical; Dependabot weekly.

## 4. Reliability (NFR-REL)

- **Atomicity**: tenant onboarding, bill+payment, booking approval — single `@Transactional` boundaries; the failure test for each is part of its packet's DoD.
- **Idempotency**: tenant creation by slug (FR-TEN-02); dev seeding; safe retries on GETs; POSTs return 409 on duplicate natural keys rather than double-writing.
- **Side-effect failure isolation**: audit/notification listeners never fail the business op (FR-AUD-03) — but count their failures in a metric (`baiti_listener_failures_total`) so silence ≠ health.
- **Backups/DR**: nightly dump, 30-day retention, RPO 24 h / RTO 4 h, rehearsed restore as a go-live gate (03 §13).
- **Graceful degradation**: file-storage outage blocks uploads only (bills still recordable without proof, flag for later attach).

## 5. Availability (NFR-AVL)

99.5 %/month target v1.0 (allows ~3.6 h downtime — honest for a single node + deploys). `/actuator/health` with DB liveness for platform probes; graceful shutdown (in-flight requests drain ≤ 30 s); deploys are stop-start at v1.0 (blue/green only post-v1.0 — documented gap, accepted). Error budget reviewed monthly; two consecutive misses trigger the availability backlog (replicas, managed PG HA).

## 6. Maintainability (NFR-MNT)

- Coverage gates in CI: backend ≥ 70 % changed-lines (JaCoCo), frontend ≥ 60 % (Vitest).
- Architecture conformance as tests: the ArchUnit suite (03 §3 rules 1–5) — boundary violations fail the build, not code review.
- Style: Spotless (google-java-format) + ESLint/Prettier — machine-enforced, never debated in review.
- Contract: OpenAPI artifact diffed per PR; generated FE types (NFR-MNT-02).
- Docs-as-code: ADRs for every §15 (03) decision; `docs/ai-context/` update rules apply to every session (archive README).
- Conventional commits `type(scope): …`; user reviews every message (CON-4).

## 7. Accessibility (NFR-ACC-01) — WCAG 2.1 AA

PR checklist (enforced on every UI packet): 4.5:1 text contrast (Tailwind palette pre-verified once, tokens only thereafter) · every input labelled + error text linked via `aria-describedby` · full keyboard path for every journey J1–J5 · visible focus ring (never `outline-none` without replacement) · 44×44 px touch targets · Headless UI for menus/dialogs/tabs (correct ARIA + focus trap for free) · form errors announced (`role="alert"`) · tables with proper `th/scope` · no color-only status signalling (status chips = color + label). Axe automated scan wired into Playwright post-MVP; manual keyboard pass is part of UAT.

## 8. Internationalisation (NFR-I18N-01)

react-i18next from the first screen; `en` bundle is the only shipped language; **zero hard-coded user-facing strings** (ESLint rule `no-literal-strings` on JSX, allowlist for technical tokens). Backend returns error *codes* (RFC 7807 `type`), frontend owns human wording — so BM (D5) is a translation file, not a refactor. All timestamps UTC in DB/API; `Asia/Kuala_Lumpur` formatting client-side; currency formatting via `Intl.NumberFormat('ms-MY', {currency:'MYR'})`.

## 9. Monitoring & Observability (NFR-OBS-01)

**Logs**: structured JSON; MDC `requestId`/`tenantId`/`userId`; retention 30 d. **Metrics** (Micrometer → Prometheus): http server timers (p50/95/99 per route), error rate, Hikari pool, JVM, `baiti_login_failures_total{tenant}`, `baiti_listener_failures_total{listener}`, `baiti_rls_missing_context_total` (custom counter wherever fail-closed triggers — a nonzero value is a bug alarm). **Health**: liveness (app) + readiness (DB ping). **Alert baselines** (platform-level at v1.0): error rate > 2 % for 5 min · p95 > 500 ms for 15 min · health down > 2 min · disk > 80 %. **Drill**: "user complaint → requestId → full request trace in < 2 min" rehearsed at M5 (runbook).

## 10. Attribute Trade-offs Made Explicit

| Tension | Ruling |
|---|---|
| Security vs DX (RLS fail-closed can hide bugs as "no rows") | Keep fail-closed; compensate with `baiti_rls_missing_context_total` metric + dev-profile WARN log when context is empty on a tenant path |
| Availability vs cost | 99.5 % on one node accepted at v1.0; money goes to correctness (tests) first |
| Performance vs simplicity | No caches/brokers until a profiler says so (03 §10) |
| Velocity vs coverage gates | Gates apply to changed lines, not repo-wide history — keeps early phases honest without freezing them |
| PDF fidelity vs correctness | Correctness wins; every deviation registered (04 §9) |

~~~~


## SOURCE: projects/baiti/docs/blueprint/06_TESTING_STRATEGY.md

SHA256 of original: ac756990f25c0b33528c246aedd6ba39f00f7b6809ff0bcfb4eedefb5a00f9ce

~~~~text
# BAiTI — Testing Strategy

> **Blueprint document 6 of 9** | Produced: 2026-07-07
> TDD is non-negotiable (CON-5): every behaviour starts as a failing test. This document defines what kinds of tests exist, what they must prove, and which of them are **release gates**. Evidence rules at §10 apply to every claim of "done".

---

## 1. Philosophy & Pyramid

Prefer **vertical-slice integration tests against real PostgreSQL** (Testcontainers) as the backbone — RLS, constraints, and transactions are the system's riskiest parts and none of them exist on mocks or H2. Unit tests cover pure logic (state machines, balance math, validators). E2E is thin and late.

```
        Playwright E2E (post-MVP)        ~ dozens   · critical journeys only
      Frontend component (Vitest+RTL)    ~ hundreds · behaviour, not markup
    Backend integration (Testcontainers) ~ hundreds · slice: HTTP→service→JPA→PG(RLS)
  Backend unit (JUnit5+Mockito)          ~ hundreds · domain rules, mappers, guards
  + ArchUnit (architecture as tests) · + contract (OpenAPI diff) · + migration test
```

Speed budget: full backend `mvn verify` ≤ 5 min local (one shared PG container per module via singleton pattern); frontend suite ≤ 1 min. A slow suite is a defect — it kills the TDD loop.

## 2. Backend Unit Tests

Scope: state-machine transition guards (complaint/maintenance/booking/bill), bill-balance arithmetic (BigDecimal edges: exact cover, overpay reject, partials), permission-evaluator logic, DTO validation annotations, approval-code generation, token-family logic. Mockito for collaborators; **never mock repositories in slice tests** — that's what §3 is for. Naming: `method_condition_expectedOutcome()`.

## 3. Backend Integration Tests (Testcontainers — the backbone)

Every feature packet ships slice tests: `MockMvc` (or `WebTestClient`) → real Spring context → real PG16 container → Flyway-migrated schema.

Mandatory baseline suites (referenced by packets):

**3.1 Migration test** — empty PG16 → all migrations apply → assert: 26 relations, RLS enabled+forced on all 24 tenant tables, policies present, `baiti_app` grants correct (and UPDATE/DELETE absent on `payments`/`activity_logs`).

**3.2 Repository smoke per aggregate** — CRUD + unique-constraint violations surface as expected exceptions.

**3.3 Cross-tenant isolation suite** — see §5. Runs in every CI build from Packet 05 onward.

**3.4 Auth suite** — login happy/wrong-password/inactive-user/suspended-tenant (all generic 401); refresh rotation; **reuse of rotated token revokes family**; logout revokes; rate limit returns 429.

**3.5 Authorization matrix** — see §5.3.

## 4. Frontend Tests

Vitest + RTL: forms validate per Zod schema (error text visible, `role="alert"`), permission-gated UI (`<Can>`) hides/shows, auth store transitions, axios interceptor refresh-on-401 flow (msw-mocked), route guards redirect. MSW (mock service worker) fixtures generated from the OpenAPI examples so FE tests can't drift from the contract. No snapshot-only tests — assert behaviour.

## 5. The Tenant-Isolation Test Suite (RELEASE GATE — every build, forever)

The suite creates **two tenants (A, B)** through the real onboarding service, then proves, at minimum:

| # | Proof | Layer proven |
|---|---|---|
| I-1 | A's user listing units sees only A's units (B seeded with distinctive rows) | full stack |
| I-2 | A requests B's resource by known UUID ⇒ **404** (not 403, not 200) | app + RLS |
| I-3 | A attempts write with B's tenant-scoped FK (e.g. payment against B's bill) ⇒ 404/409, no row written | WITH CHECK |
| I-4 | JWT claim tenant ≠ resolved slug ⇒ 401 before controller | layer 1 |
| I-5 | Raw `JdbcTemplate` query with **no** tenant context ⇒ 0 rows (fail closed) | RLS alone |
| I-6 | Raw insert without context ⇒ rejected | RLS WITH CHECK alone |
| I-7 | `current_user` in runtime pool = `baiti_app` and `rolbypassrls = false`; owner-bypass regression canary: connect as `baiti_app`, `SET app.current_tenant = A`, select B's rows ⇒ 0 | §6.2 fix stays fixed |
| I-8 | `@Async` listener writes (audit/notification) land under the *originating* tenant | event tenant propagation |
| I-9 | Tenant onboarding rollback: force step-4 failure ⇒ no tenants row, no partial seeds | FR-TEN-02 |

Failure of any I-test **blocks merge and blocks release** — no exceptions, no skips (root SOP §4.4).

**5.3 Authorization matrix test**: parametrised over the access-control grid (02 §8): for every (endpoint × role) pair, expected 2xx/403/404. The grid lives as a test fixture table so adding an endpoint without classifying it fails the test (`unmapped endpoint` assertion via endpoint enumeration from the OpenAPI doc). Own-scope (`*_OWN`) endpoints additionally prove: Resident 1 cannot read Resident 2's records *within the same tenant*.

## 6. System & UAT Testing

**System testing** (staging, per milestone): journey scripts J1–J5 (02 §5) executed end-to-end against a deployed build with two seeded tenants; evidence captured per the existing templates in `docs/ai-context/06_TESTING_EVIDENCE/browser_verification.md` (step/expected/actual tables — those templates are adopted as-is, including the Phase-5 and Phase-8 flow tables already defined there).

**UAT plan** (pre-v1.0, with Anep + one friendly MC persona if available):
- Coverage: per role × per module CRUD + each state machine walked to every terminal state + billing lifecycle with partial payment + cross-tenant spot checks from the UI.
- Entry criteria: all I-tests green in CI, system-test evidence current, seed data reset script working.
- Exit criteria: zero SEV-1/2 open; SEV-3s triaged into backlog; sign-off note recorded in `docs/ai-context/06_TESTING_EVIDENCE/`.
- UAT defects follow the bug template in `docs/ai-context/03_BUG_HISTORY/unresolved_bugs.md`.

## 7. Performance & Stress Testing (milestone M5, pre-go-live)

Tool: **k6** against staging with seeded volume (2 tenants × 500 units × 12 months bills ≈ 12 k bills + payments).
- Load: 50 VU mixed read/write for 10 min ⇒ assert p95 < 200 ms reads / < 400 ms writes, 0 errors.
- Stress: ramp to 200 VU ⇒ find the knee; document it; no crashes/leaks (heap stable).
- Soak: 20 VU for 2 h ⇒ no connection-pool exhaustion, no memory creep.
- N+1 audit: Hibernate statistics on list endpoints during load — query count per request must be O(1), not O(rows).
Results filed in testing-evidence; regressions vs the recorded baseline > 20 % fail the release checklist.

## 8. Security Testing

| Check | When |
|---|---|
| OWASP Dependency-Check (backend) + `npm audit` (frontend) fail on high/critical | every CI run |
| Isolation suite (§5) — the tenant-boundary pen-test in code | every CI run |
| AuthZ matrix (§5.3) | every CI run |
| Secret scan (git-secrets/gitleaks pre-commit + CI) | every commit |
| Manual OWASP Top-10 pass with the `security-review` checklist: injection (parameterised only), broken auth (token flows §3.4), sensitive-data exposure (log redaction spot check), broken access control (matrix + IDOR attempts with foreign UUIDs), security misconfig (actuator exposure, CORS allowlist, headers), SSRF/file upload (type/size/path tests) | before each milestone release |
| JWT abuse cases: expired, wrong signature, `alg:none`, tampered claims, replayed rotated refresh | Packet 05 tests, kept forever |

## 9. Regression & Gates Summary

| Gate | Enforced where |
|---|---|
| All tests green, zero skips without written reason | CI, every PR |
| Backend ≥ 70 % / frontend ≥ 60 % changed-line coverage | CI (JaCoCo / Vitest) |
| Migration test + isolation suite + authz matrix | CI, every PR |
| ArchUnit architecture rules | CI, every PR |
| OpenAPI breaking-change diff | CI, every PR |
| Lint/format (Spotless, ESLint) | CI + pre-commit |
| k6 baseline regression < 20 % | release checklist |
| Restore-from-backup rehearsal | go-live gate |

## 10. Acceptance-Criteria & Evidence Conventions

- Every FR implemented gets Given/When/Then criteria in its packet **before** code; the failing test is written from the criteria verbatim.
- **Verification-before-completion** (root skill, localised here): no packet, task, or phase is reported complete without the actual command output (test run, curl, or screenshot) captured — to the PR description and, for milestones, to `docs/ai-context/06_TESTING_EVIDENCE/`. "It should work" is a review-rejection phrase.
- Bug fixes: reproduce with a failing test first (systematic-debugging skill); the test stays as regression armor.
- Flaky test policy: quarantine ≤ 7 days with an issue; a quarantined isolation/authz test blocks release anyway.

~~~~


## SOURCE: projects/baiti/docs/blueprint/07_IMPLEMENTATION_ROADMAP.md

SHA256 of original: 7ff26c07fae4b77e12fc09b927b344b7d5ccde58eeaf1223d2c846e663bed880

~~~~text
# BAiTI — Implementation Roadmap

> **Blueprint document 7 of 9** | Produced: 2026-07-07
> Work is packaged as AI implementation packets (P00–P18, defined in `08_ai_packets/`); this document sequences them into milestones with gates, dependencies, risks, estimates, and rollback rules. **No packet may start before its dependencies' Definition of Done is evidenced.**

---

## 1. Epic Map

| Epic | Packets | Delivers |
|---|---|---|
| E1 Foundation | P00–P03 | verified env · governed repo · runnable skeleton · migrated schema |
| E2 Security core | P04–P05 | entities/repos · tenancy+auth+RBAC · **isolation proven** |
| E3 Delivery rails | P06–P07 | CI/CD · frontend shell with auth |
| E4 v1.0 modules | P08–P12 | property · people · finance · complaints · maintenance |
| E5 Hardening | P13 + M5 activities | dashboards · observability · perf/security/UAT passes |
| E6 Go-live | P18 | staging · production · DR rehearsal · runbook |
| E7 v1.x modules | P14–P17 | facilities · community · visitors · notification centre |

## 2. Milestones, Gates & Exit Criteria

```
M0 ──▶ M1 ──▶ M2 ══[G-RLS]══▶ M3 ──▶ M4 ──▶ M5 ──▶ M6(v1.0 live) ──▶ M7(v1.x)
              ▲                 ▲
        [G-NAME done in P01]  [G-ANEP before P07 FE work]   [G-PUSH before any remote]
```

**Gates (hard stops):**
- **G-NAME** — rename decision executed: folder `baiti`, ADR-0001 recorded (P01, needs user confirmation to rename the folder).
- **G-RLS** — the entire isolation suite I-1…I-9 green in CI. **No feature module (P08+) may begin before this** — root instruction from the launch prompt, now enforced by packet dependencies.
- **G-ANEP** — Anep meeting outcome recorded (`meeting/05_OUTCOME.md`): stack ratified, frontend ownership assigned, MVP split confirmed (SRS ASM-2). Blocks P07+ frontend packets only; backend continues regardless.
- **G-PUSH** — GitHub location/visibility decided (D2). Blocks the first `git push`/repo creation only; local commits proceed from P01. Per CON-4, no push ever happens without explicit user instruction.

| Milestone | Contains | Exit criteria (all evidenced per 06 §10) |
|---|---|---|
| **M0** Environment | P00 | `java 17+`, `mvn`, `node 18+`, `docker ps`, `git`, `gh` verified; output logged to `docs/audits/PHASE0_VERIFICATION.md` |
| **M1** Foundation | P01, P02, P03 | local repo with governed structure; `mvn verify` green incl. health test; all 28 migrations apply on Testcontainers; migration test green; ArchUnit baseline green |
| **M2** Security core | P04, P05 | all entities+repos with smoke tests; login/refresh/logout/me working; onboarding atomic; **G-RLS passed** |
| **M3** Rails | P06, P07 | CI green on a test PR (both workflows); branch protection on; FE login → protected dashboard against local BE; generated API types wired |
| **M4** v1.0 modules | P08–P12 | each module: BE slice tests + FE screens + matrix rows + I-suite still green; journeys J1–J3 pass on dev |
| **M5** Hardening | P13 + §7/§8 of 06 | k6 targets met; security pass clean; UAT exit criteria met; observability drill < 2 min |
| **M6** Go-live | P18 | staging + prod up on chosen target (D3 decided); restore rehearsal evidenced; runbook exists; rollback rehearsed |
| **M7** v1.x | P14–P17 | facilities/community/visitors/notification-centre live; J4 passes |

## 3. Dependency Rules (machine-checkable)

```
P00 ◀ P01 ◀ P02 ◀ P03 ◀ P04 ◀ P05
P05 ◀ P06        (CI needs the full test suite to be meaningful)
P05 ◀ P07        (FE auth needs real endpoints)  + G-ANEP
P05 ◀ P08 ◀ P09 ◀ P10          (people screens need property; finance needs both)
P09 ◀ P11, P12                  (complaints/maintenance need residents/users)
P10,P11,P12 ◀ P13               (dashboard aggregates need data models)
P13 ◀ P18 ◀ P14..P17            (go-live before v1.x epics)
```
Inside every module packet: backend slice first (tests green), then frontend consuming the frozen contract. Two-person parallelism: after M3, Faisal runs Pn backend while Anep runs Pn-1 frontend.

## 4. Complexity & Calendar Estimate

Basis: CON-3 (~12 h/week combined), packet sizes S ≈ ≤6 h, M ≈ 6–15 h, L ≈ 15–30 h.

| Packet | Size | Packet | Size |
|---|---|---|---|
| P00 env | S | P08 property | M |
| P01 bootstrap | S | P09 people | L |
| P02 backend skeleton | M | P10 finance | L |
| P03 migrations | L | P11 complaints | L |
| P04 entities/repos | L | P12 maintenance | M |
| P05 security+tenancy | **XL (split into 5 sub-slices in the packet)** | P13 dashboards/obs | M |
| P06 CI/CD | M | P18 deployment | L |
| P07 FE shell | L | P14–P17 (each) | M–L |

Calendar (with the meeting brief's honest 30 % buffer): **M0–M2 ≈ 5–6 wks · M3 ≈ 2 wks · M4 ≈ 8–10 wks · M5–M6 ≈ 3–4 wks → v1.0 live ≈ 4.5–5.5 months**; M7 adds ~6–8 wks. The old "3–4 months to MVP" claim is superseded — it ignored hardening and go-live.

## 5. Consolidated Risk Register (supersedes plan §9 and audit §6 lists)

| ID | Risk | L×I | Mitigation / owner |
|---|---|---|---|
| RR-1 | **Cross-tenant leak** | L×CRIT | 3 layers + I-suite as permanent CI gate (G-RLS); 404-not-403 rule |
| RR-2 | **RLS silently not binding (owner-bypass / BYPASSRLS misconfig)** — *new, found in discovery* | M×CRIT | dual DB roles + `FORCE` + I-7 canary asserts `baiti_app`+`rolbypassrls=false` every build |
| RR-3 | Tenant context bleed across pooled connections | M×CRIT | reset-on-return in `TenantAwareDataSource`; I-5/I-6 fail-closed proofs |
| RR-4 | Tenant lost in async listeners (audit rows mis-tenanted) | M×H | tenantId travels in event payload; I-8 |
| RR-5 | Anep expectations diverge (stack/scope/ownership) | M×H | G-ANEP gate; backend-first sequencing keeps his lane unblocked |
| RR-6 | Part-time capacity + scope creep | H×M | MoSCoW in SRS; packets sized ≤ evening chunks; v1.x strictly gated behind go-live |
| RR-7 | Testcontainers slow on Windows kills TDD loop | M×M | singleton container; suite budget 5 min enforced as a defect |
| RR-8 | Refresh rotation lockouts (race on parallel tabs) | L×H | family model tolerates one in-flight rotation; §3.4 tests; env-flag to disable rotation as break-glass |
| RR-9 | PDF typos/miscounts re-enter via careless generation | M×M | 04 §9 deviation register is normative; review checklist item |
| RR-10 | Editing applied migrations | M×M | immutability rule + checksum failure in CI |
| RR-11 | PDPA: real personal data in seeds/logs | L×H | synthetic-only rule; secret/PII scan; log-redaction review |
| RR-12 | Deployment target indecision stalls M6 | M×L | matrix ready (03 §12); decision needed only at M5 exit |
| RR-13 | Two-person bus factor / session amnesia | M×M | this blueprint + `docs/ai-context/` update protocol every session |
| RR-14 | JWT secret leak | L×CRIT | env-only, scanner, rotation runbook (accepted cost: global logout) |

## 6. Rollback Considerations by Stage

| Stage | Rollback story |
|---|---|
| Pre-push (M1–M2, local-only repo) | `git revert`/reset; nothing external exists — cheapest period to change course (that's why security core sits here) |
| Schema (all stages) | **Forward-fix only** (no Flyway undo): new `Vn+1` migration; pre-deploy backup mandatory; expand-migrate-contract for live changes |
| App releases (M6+) | previous image tag retained; redeploy = rollback; deploy checklist asks "does the new migration break the previous app?" |
| Feature misfire in prod | v1.0 has no flag framework (deliberate); rollback = redeploy previous tag; the one env flag: refresh-rotation disable (RR-8) |
| Failed go-live | staging is the rehearsal; go-live checklist includes restore drill + rollback drill *before* DNS cutover |

## 7. Standing Instructions for Every Packet Executor

1. Read `08_ai_packets/README.md` (protocol) + your packet + every blueprint doc it references. The blueprint overrides older repo docs (00 §2).
2. TDD: failing test first; the packet's acceptance criteria are the test names.
3. Never touch: applied migrations, generated `types.gen.ts`, another packet's scope ("no opportunistic improvement" — root SOP §4.5).
4. Every session ends with the `docs/ai-context/` updates (status + session history) and evidence attached.
5. Commit protocol per CON-4: draft message → user reviews → commit; **never push**.
6. When the packet conflicts with reality (compile error in a spec snippet, missing dependency), stop and record the deviation in the session log rather than improvising architecture.

~~~~


## SOURCE: projects/baiti/docs/blueprint/08_ai_packets/PACKET_00_environment.md

SHA256 of original: d468e43f34432ee510bbdf1d9e450cc83a38e705567c2c154a18f7ee9514550b

~~~~text
# P00 — Environment Verification & Provisioning

**Objective**: A verified Windows dev environment able to build and test both stacks; evidence on file. Nothing else in the programme may start before this.

**Scope**
- In: verify/install Java 17 (Corretto), Maven, Node LTS (18/20+), Docker Desktop, git, GitHub CLI; confirm Java 8 coexistence for sibling projects (per-project `JAVA_HOME`).
- Out: any file in the repo other than the verification log; any code.

**Dependencies**: none.

**Files to create**
- `docs/audits/PHASE0_VERIFICATION.md` — raw command outputs + install actions taken.

**Expected procedure**
1. Run and capture: `java -version` · `mvn -v` · `node -v` · `npm -v` · `docker ps` · `git --version` · `gh auth status`.
2. For each missing/old tool, install (`winget install Amazon.Corretto.17`, `Apache.Maven`, `OpenJS.NodeJS.LTS`, `Docker.DockerDesktop`, `GitHub.cli`) or record the manual-installer fallback used; re-run the check.
3. Set a per-project `JAVA_HOME` strategy (do not change the global default if Java 8 projects depend on it); verify a sibling Laravel/Java project still functions if applicable.
4. `docker run --rm hello-world` to prove the daemon actually runs (Docker Desktop on Windows frequently installs but doesn't start).

**Testing requirements**: the captured outputs ARE the test. Every command must show the expected minimum version.

**Definition of Done**
- [ ] All seven commands succeed with: Java ≥17, Maven ≥3.9, Node ≥18, Docker daemon responding, git present, `gh` authenticated (or explicitly deferred with G-PUSH note).
- [ ] `PHASE0_VERIFICATION.md` committed-ready with verbatim outputs and dates.
- [ ] Any tool that could not be installed is documented as a blocker with the attempted commands — do not proceed to P01 with missing Java/Maven/Node/Docker.

~~~~


## SOURCE: projects/baiti/docs/blueprint/08_ai_packets/PACKET_01_repo_bootstrap.md

SHA256 of original: fd85dc221d54f3840f5bedd29be52477cf18e8c939faa552d9dd5a9d84db56f0

~~~~text
# P01 — Repo Bootstrap & Governance

**Objective**: A local git repository named and governed for BAiTI: monorepo skeleton, agent rules, env-var contract, local database infrastructure with the **two-role bootstrap** (this is where RLS enforceability is born), and the first user-approved commit.

**Scope**
- In: folder rename (with user confirmation — gate G-NAME), `git init`, governance files, docs tree, docker-compose dev DB, ADRs 0001/0002.
- Out: any Java/TS code; GitHub remote (G-PUSH); backend/frontend scaffolds (P02/P07).

**Dependencies**: P00. **Gate**: G-NAME — ask the user to confirm renaming `Anep's Project (Baiti)` → `baiti` before executing.

**Files to create**
```
baiti/
├── .gitignore                  # Java (target/), Node (node_modules/, dist/), IDE, .env*, *.local
├── .env.example                # exactly the inventory in 03_ARCHITECTURE §8, each var commented
├── README.md                   # what BAiTI is, stack, quickstart pointers, blueprint pointer
├── CLAUDE.md                   # project agent rules (content spec below)
├── AGENTS.md                   # same rules for non-Claude agents (may @-reference CLAUDE.md)
├── infra/
│   ├── docker-compose.yml      # postgres:16 + pgadmin
│   └── db-init/01_roles.sql    # role bootstrap (below)
├── docs/{adr,audits,architecture,database,testing,security,deployment,specs,plans}/.gitkeep
├── docs/adr/0001-project-naming.md      # MyComunity→BAiTI history, folder/repo/package/class choices
└── docs/adr/0002-monolith-monorepo.md   # summarised from 03_ARCHITECTURE §1
```
(Existing `docs/blueprint/`, `docs/ai-context/`, `docs/audits/`, `meeting/`, legacy PDF/plan files are kept in place and enter version control as-is.)

**Expected architecture**
- `docker-compose.yml`: service `db` = `postgres:16`, env from `.env` (`POSTGRES_DB=baiti`, superuser creds), port 5432, healthcheck `pg_isready`, volume; service `pgadmin` optional profile. Mount `db-init/` at `/docker-entrypoint-initdb.d/`.
- `db-init/01_roles.sql` (runs once at first container start; uses psql var substitution from env — never hard-code passwords):
  ```sql
  CREATE ROLE baiti_migrator LOGIN PASSWORD :'mig_pw';
  CREATE ROLE baiti_app LOGIN PASSWORD :'app_pw' NOBYPASSRLS;
  ALTER DATABASE baiti OWNER TO baiti_migrator;
  GRANT USAGE ON SCHEMA public TO baiti_app;
  ALTER SCHEMA public OWNER TO baiti_migrator;
  ```
  (Wire env → psql vars via a small wrapper script; document in the file header. Prod bootstrap uses the same SQL manually — note it in `docs/deployment/`.)
- `CLAUDE.md` (project-level, LEVEL 2 under the root SOP) must contain, concisely: purpose + current state; stack; **source-of-truth pointer to `docs/blueprint/`**; non-negotiables (multi-tenant isolation mandatory; RLS proven before feature work; TDD; no secrets; commit protocol CON-4 — draft → user edits → commit, never push; never edit applied migrations; deviation register 04 §9 is normative); allowed commands (`mvn verify`, `npm test`, `docker compose up -d`, …); forbidden actions; `docs/ai-context/` update duties; evidence rules.

**Testing requirements**
- `docker compose up -d` → `docker compose ps` healthy; `psql -U baiti_app -d baiti -c "select current_user"` connects; `psql` as `baiti_app`: `SELECT rolbypassrls FROM pg_roles WHERE rolname='baiti_app'` = false. Capture outputs.
- `git log --oneline` shows the initial commit(s) with user-approved message.

**Definition of Done**
- [ ] Folder renamed with user confirmation; ADR-0001 records it.
- [ ] `git init` on branch `main`; `.gitignore` proven by `git status` (no `.env`, no junk).
- [ ] Compose DB up with both roles verified NOBYPASSRLS-correct.
- [ ] CLAUDE.md/AGENTS.md exist with the mandated content; `.env.example` matches 03 §8 exactly.
- [ ] First commit executed only after user edited/approved the drafted message; **no remote configured**.

~~~~


## SOURCE: projects/baiti/docs/blueprint/08_ai_packets/PACKET_02_backend_skeleton.md

SHA256 of original: 99f873abdd24b75bbadf6bfd2867f454b5519a5d2382b8a4c492beba3f384e3e

~~~~text
# P02 — Backend Skeleton

**Objective**: A Spring Boot 3 / Java 17 Maven project under `backend/` that boots, exposes health, runs one green Testcontainers test, and carries all quality tooling — before any business code exists.

**Scope**
- In: Maven project, profiles, dual-datasource configuration shell, quality plugins, health test.
- Out: migrations (P03), entities (P04), security (P05) — `/actuator/health` is permitted anonymously for now with a `// P05 locks this down` note.

**Dependencies**: P01.

**Files to create**
```
backend/
├── pom.xml                     # parent spring-boot-starter-parent 3.x
├── .mvn/ + mvnw, mvnw.cmd      # wrapper committed
├── src/main/java/my/baiti/BaitiApplication.java
├── src/main/java/my/baiti/config/DataSourceConfig.java   # app pool (baiti_app) + flyway datasource (baiti_migrator)
├── src/main/resources/application.yml
├── src/main/resources/application-dev.yml
├── src/main/resources/application-test.yml
├── src/main/resources/application-prod.yml
└── src/test/java/my/baiti/HealthIT.java                  # Testcontainers context+health test
```

**Expected architecture**
- Dependencies: web, data-jpa, security, validation, flyway-core (+flyway-database-postgresql), actuator, postgresql driver, lombok, springdoc-openapi, testcontainers (junit-jupiter, postgresql), spring-security-test, archunit-junit5 (test), micrometer-registry-prometheus, bucket4j (may defer to P05).
- Plugins: surefire/failsafe split (`*IT` = integration), Spotless (google-java-format) bound to `check`, JaCoCo with 70 % changed-line rule (activated fully in P06 CI), OWASP dependency-check (CI profile — slow locally).
- Config (03_ARCHITECTURE §8): `spring.datasource.*` ← `DB_APP_USER` (Hikari runtime); `spring.flyway.user/password` ← `DB_MIGRATOR_*`; `jpa.hibernate.ddl-auto: validate` in ALL profiles; `flyway.locations: classpath:db/migration`; actuator exposes `health,info` only; prod profile has **no defaults** for secrets (missing env = startup failure, by design).
- Security starter present ⇒ everything except `/actuator/health` 401s by default — acceptable at this packet.

**Testing requirements**
- `HealthIT`: singleton `PostgreSQLContainer("postgres:16")` pattern (06_TESTING §1 speed budget), `@DynamicPropertySource` wiring both datasource + flyway props; asserts context loads and `GET /actuator/health` = 200 `UP`. (No migrations exist yet — Flyway on an empty location must be configured to not fail: keep `db/migration` folder with a `.gitkeep` and `flyway.fail-on-missing-locations: false` until P03 lands, then remove the relaxation in P03.)

**Definition of Done**
- [ ] `./mvnw verify` green including `HealthIT` (evidence: output captured to `docs/audits/PHASE1_BACKEND_BOOTSTRAP_EVIDENCE.md`).
- [ ] `./mvnw spring-boot:run` with compose DB up boots on :8080, health UP, and the log line proves the runtime pool user is `baiti_app` (log `current_user` at startup once, DEBUG).
- [ ] Spotless check passes; wrapper committed; no secrets anywhere (`.env` consumed via environment, not committed).
- [ ] Commit(s) per protocol.

~~~~


## SOURCE: projects/baiti/docs/blueprint/08_ai_packets/PACKET_03_database_migrations.md

SHA256 of original: bd5e416f8f977cf350725b5adf2bf8dda050df8b6668dce6f2886b5cd44651be

~~~~text
# P03 — Database Migrations V1–V28

**Objective**: The complete BAiTI schema — 26 relations, constraints, indexes, RLS — applied by Flyway and proven by a migration test. The single DDL source is `04_DATABASE_DESIGN.md`; this packet is a transcription task, not a design task.

**Scope**
- In: migration files V1–V28, migration integration test, grants/append-only revokes, removal of P02's `fail-on-missing-locations` relaxation.
- Out: entities (P04), seed data (P05's `DevDataInitializer`), any SQL seeds (§ none exist by design — 04 §6).

**Dependencies**: P02.

**Files to create**
```
backend/src/main/resources/db/migration/
  V1__baseline_extensions_and_grants.sql        V15__payments.sql
  V2__tenants.sql                               V16__complaint_categories.sql
  V3__super_admins.sql                          V17__complaints.sql
  V4__permissions.sql                           V18__complaint_updates.sql
  V5__roles.sql                                 V19__maintenance_requests.sql
  V6__roles_permissions.sql                     V20__facilities.sql
  V7__users.sql                                 V21__facility_bookings.sql
  V8__refresh_tokens.sql                        V22__announcements.sql
  V9__blocks.sql                                V23__events.sql
  V10__units.sql                                V24__visitor_pre_registrations.sql
  V11__residents.sql                            V25__visitors.sql
  V12__family_members.sql                       V26__notifications.sql
  V13__payment_methods.sql                      V27__activity_logs.sql
  V14__bills.sql                                V28__enable_rls.sql
backend/src/test/java/my/baiti/db/MigrationIT.java
```

**Expected architecture (binding rules)**
- Column definitions, checks, uniques, partial indexes: **exactly** 04 §4 per table; base columns per 04 §1; enum CHECKs per 04 §1.6.
- V1: `CREATE EXTENSION IF NOT EXISTS citext;` + `ALTER DEFAULT PRIVILEGES FOR ROLE baiti_migrator IN SCHEMA public GRANT SELECT,INSERT,UPDATE,DELETE ON TABLES TO baiti_app;` (+ sequences equivalent). No role creation, no passwords (roles exist from P01 bootstrap).
- V28: for each of the 24 tenant tables — `ENABLE`/`FORCE ROW LEVEL SECURITY` + `tenant_isolation` policy with `USING` **and** `WITH CHECK` on `current_setting('app.current_tenant', true)::uuid` (04 §5). Then: `REVOKE UPDATE, DELETE ON payments, activity_logs FROM baiti_app;` `tenants`: self-row SELECT policy; `super_admins`: RLS enabled, zero policies for `baiti_app`.
- Every FK gets an explicit index unless it's the leading column of an existing unique (04 §1.10).
- One table per file; header comment links the 04 §4 subsection; PDF-typo spellings anywhere = defect (04 §9).

**Testing requirements** — `MigrationIT` (06_TESTING §3.1), Testcontainers PG16 **with the two roles created in test setup** (mirror P01's bootstrap SQL in the container init):
1. Flyway (as `baiti_migrator`) applies V1–V28 cleanly on an empty DB.
2. Assert 26 relations exist; spot-check 5 representative column definitions (types + NOT NULL) against 04 §4.
3. Assert from `pg_tables`/`pg_policies`: `rowsecurity=true` AND `forcerowsecurity=true` and a `tenant_isolation` policy for all 24 tenant tables.
4. Assert `baiti_app` has no UPDATE/DELETE on `payments`/`activity_logs` (`has_table_privilege`).
5. RLS smoke (pre-P05, raw JDBC as `baiti_app`): insert tenant A+B as migrator; `set_config('app.current_tenant', A)` sees only A's rows in `blocks`; unset context sees zero; insert into B while set to A is rejected.

**Definition of Done**
- [ ] `./mvnw verify` green including `MigrationIT`; output captured to `docs/audits/` evidence file.
- [ ] `flyway.fail-on-missing-locations` relaxation removed.
- [ ] Grep proves zero occurrences of `tittle|loacation|messaage|premission|bilings|billings` in `db/migration/`.
- [ ] Commits grouped per domain (tenancy/RBAC, property+residency, finance, complaints+maintenance, v1.x tables, system+RLS), each user-approved.

~~~~


## SOURCE: projects/baiti/docs/blueprint/08_ai_packets/PACKET_04_entities_repositories.md

SHA256 of original: dbbc6a37d8da57b4575468b9c4c34eb57b1217dda1f6a7b24e72cb52f304ec49

~~~~text
# P04 — JPA Entities & Repositories

**Objective**: Every table mapped to a JPA entity with the tenant-aware base class, a Spring Data repository per aggregate, repository smoke tests, and the ArchUnit rule set activated.

**Scope**
- In: `TenantAwareBaseEntity`, all entities + enums, repositories, JPA auditing, `@TenantId` wiring (declaration only — the resolver arrives in P05), ArchUnit tests, repo smoke tests.
- Out: services, controllers, DTOs (module packets); TenantContext/resolvers (P05).

**Dependencies**: P03.

**Files to create** (package-by-feature under `my.baiti.…`)
```
common/TenantAwareBaseEntity.java     common/AuditorAwareImpl.java (stub → P05)
tenancy/Tenant.java  security/SuperAdmin.java  security/RefreshToken.java
people/{User,Role,Permission,RolePermission,Resident,FamilyMember}.java (+ enums)
property/{Block,Unit}.java            finance/{PaymentMethod,Bill,Payment}.java
complaints/{ComplaintCategory,Complaint,ComplaintUpdate}.java
maintenance/MaintenanceRequest.java   facilities/{Facility,FacilityBooking}.java
community/{Announcement,Event}.java   visitors/{Visitor,VisitorPreRegistration}.java
system/{Notification,ActivityLog}.java
…/(each package)/*Repository.java     (package-private where possible)
test: my/baiti/arch/ArchitectureTest.java · per-aggregate *RepositoryIT.java
```

**Expected architecture**
- `TenantAwareBaseEntity` (`@MappedSuperclass`): `@Id UUID id` (generated), `@TenantId UUID tenantId` (Hibernate 6 discriminator — 03 §6.1 layer 2), `@CreatedDate/@LastModifiedDate Instant`, `@CreatedBy/@LastModifiedBy UUID`, `@EntityListeners(AuditingEntityListener.class)`. `Tenant` and `SuperAdmin` do NOT extend it.
- Entity idiom: `meeting/03_SPRINGBOOT_REFRESHER.md §3.1` — Lombok getters/setters, `@ManyToOne(fetch = LAZY)` everywhere, `@Enumerated(STRING)` enums matching the CHECK lists in 04 §4 exactly, `columnDefinition` only where needed (citext, numeric(12,2), jsonb via `JdbcTypeCode`).
- Repositories extend `JpaRepository<T, UUID>`; only aggregate roots get repositories exposed beyond the package (e.g. `ComplaintUpdate` is reached via `Complaint`); derived-query methods only for what smoke tests need now — module packets add theirs.
- ArchUnit rules (03 §3, all five): entity-inheritance, controller/repository layering (trivially green now), cross-package via services only, JWT-import restriction, `Instant`-only temporal fields.

**Testing requirements**
- Per aggregate `*RepositoryIT` (Testcontainers, migrator-seeded tenant row, `set_config` tenant context via test helper): save→find round-trip; unique-constraint violation surfaces (`DataIntegrityViolationException`) for each 04 §4 unique; enum round-trip; `createdAt` populated.
- `ddl-auto: validate` passing IS the schema-mapping test — a mismatched column fails context startup.
- ArchUnit suite green.

**Definition of Done**
- [ ] All 26 relations mapped; `./mvnw verify` green (validate + smoke + ArchUnit); evidence captured.
- [ ] No relationship uses EAGER; no entity is exposed by a controller (none exist — rule armed for the future).
- [ ] Commits per domain group, user-approved.

~~~~


## SOURCE: projects/baiti/docs/blueprint/08_ai_packets/PACKET_05_security_tenancy.md

SHA256 of original: 555e8b06b7a20b99830c714a7bac71da41de6761ee77b398b8fc8e1ff48482ad

~~~~text
# P05 — Security & Tenancy Core (XL — execute as five sequential slices)

**Objective**: The load-bearing packet. Tenant context propagation to PostgreSQL, JWT auth with rotating refresh, RBAC enforcement, super-admin plane, atomic tenant onboarding, dev seeding — finished by the full isolation suite. **Exit = gate G-RLS**: nothing after this packet may start until I-1…I-9 are green in CI-equivalent runs.

**Dependencies**: P04. **References**: 03_ARCHITECTURE §6–§7 (normative), 02_SYSTEM_ANALYSIS §4.1–4.2 & §8, 06_TESTING §3.4, §5.

---

## Slice 5a — Tenant context & fail-closed datasource
Files: `tenancy/{TenantContext,TenantResolver,HeaderTenantResolver,SubdomainTenantResolver,TenantContextFilter}.java`, `config/TenantAwareDataSource.java`, Hibernate `CurrentTenantIdentifierResolver` impl.
- `TenantContext`: ThreadLocal holder; `clear()` in filter `finally`. Resolver chosen by profile (03 §6.4).
- `TenantAwareDataSource` (03 §6.3): wraps Hikari; on borrow `set_config('app.current_tenant', ctx, false)` or `RESET`; proxied `close()` always `RESET`s before pool return.
- `@TenantId` resolver reads `TenantContext` (activates the layer-2 filter declared in P04).
Tests: I-5 and I-6 (raw JdbcTemplate, no context ⇒ 0 rows / rejected insert); context-bleed test (borrow-set-return-borrow on 1-connection pool ⇒ second borrow sees no context); I-7 canary (`current_user='baiti_app'`, `rolbypassrls=false`, cross-tenant select ⇒ 0).

## Slice 5b — JWT authentication
Files: `security/{JwtService,JwtAuthenticationFilter,SecurityConfig,AuthController,AuthService,RefreshTokenService,LoginRateLimiter}.java` + DTOs.
- Endpoints `POST /api/auth/login|refresh|logout`, `GET /api/auth/me` (FR-AUTH-01…06). SecurityConfig per refresher §6 idiom: stateless, CSRF off, `/api/auth/**` permitAll, health permitAll, all else authenticated.
- Access token: 15 min HS256, claims `userId,tenantId,roles,permissions,jti`; secret from env only.
- Refresh: opaque 256-bit random → SHA-256 into `refresh_tokens`; rotation + family revocation on reuse (03 §7.2); web = httpOnly Secure SameSite=Strict cookie on `/api/auth/refresh`, body fallback accepted (03 §7.4). CORS allowlist with credentials.
- Rate limiting: bucket4j per-IP and per-(tenant,email) on login (429).
Tests: full 06 §3.4 suite + JWT abuse set (expired/bad-signature/`alg:none`/tampered tenant claim) + generic-401 assertions (same body for wrong-password / no-user / suspended tenant / unknown slug).

## Slice 5c — RBAC enforcement
Files: `people/PermissionCatalog.java` (enum = the machine copy of 02 §8), `people/DefaultRoleGrants.java`, `security/PermissionEvaluator` wiring, `@EnableMethodSecurity`.
- Login resolves role→permissions into claims; `hasAuthority('<CODE>')` guards; own-scope helper (`ResidentScopeGuard`) for `*_OWN` service predicates.
- Startup `PermissionSyncService`: idempotently upserts missing catalog permissions + default grants per tenant (04 §2 rationale).
Tests: authz-matrix harness (06 §5.3) with fixture table seeded from 02 §8; endpoint-enumeration assertion armed (any future unclassified endpoint fails).

## Slice 5d — Super-admin plane & tenant onboarding
Files: `tenancy/admin/{SuperAdminAuth…,TenantAdminController,TenantOnboardingService}.java`, privileged-datasource seam (`@UsesPrivilegedDataSource` annotation + second `JdbcTemplate`/`EntityManager` on the migrator datasource, 03 §6.5).
- `POST/GET /api/admin/tenants` on a separate filter chain requiring a SuperAdmin principal (separate login `POST /api/admin/auth/login`).
- Onboarding (02 §4.1): single transaction — tenant row, roles/permissions copies from catalog, first Admin user (`must_change_password=true`), TENANT_CREATED audit; idempotent by slug (409, zero writes).
Tests: I-9 (forced mid-failure ⇒ full rollback); duplicate slug; tenant-admin JWT cannot call `/api/admin/**` (403); ArchUnit: `tenancy.admin` imports no domain repositories.

## Slice 5e — Dev seed + the isolation suite
Files: `config/DevDataInitializer.java` (`@Profile("dev")`, idempotent, calls real onboarding for two fictional tenants with synthetic-only data per `docs/ai-context/04_DATABASE_STATE/seeders_status.md` PDPA rules), `test/…/TenantIsolationIT.java`.
- Implement I-1…I-9 (06 §5) verbatim as named test methods.
Exit evidence: full `./mvnw verify` output + the I-suite listing filed to `docs/ai-context/06_TESTING_EVIDENCE/` and `docs/security/RLS_TEST_STRATEGY.md` written (one page: what the suite proves, how to extend it per new table).

---

**Definition of Done (packet)**
- [ ] All five slices' tests green in one `./mvnw verify`; coverage gate holds.
- [ ] G-RLS evidence filed; `docs/ai-context/01_CURRENT_STATUS.md` flips the milestone.
- [ ] Login→me→refresh→logout demonstrated with curl transcript against dev profile + compose DB (two seeded tenants).
- [ ] No secret material in repo; JWT secret consumed from env; commits sliced 5a–5e, each user-approved.

~~~~


## SOURCE: projects/baiti/docs/blueprint/08_ai_packets/PACKET_06_cicd.md

SHA256 of original: 2ec132a372eb739dc5fa808ba45dd03da2a1807c431dd467d09792dd7bed78af

~~~~text
# P06 — CI/CD Foundation

**Objective**: Every PR proven by machines: build, tests (including migration + isolation suites), quality gates, security scans. CD stubs prepared, activated at M6.

**Scope**
- In: two CI workflows, Dependabot, secret scanning, OpenAPI artifact job, branch-protection documentation.
- Out: actual deployment jobs (P18); the GitHub repo itself exists only after **G-PUSH** — until then workflows are authored and validated locally (`act` optional) and this packet's DoD is "ready + documented", flipping to "green on PR" the day the remote exists.

**Dependencies**: P05 (a CI without the isolation suite would certify nothing). **Gate**: G-PUSH for anything remote.

**Files to create**
```
.github/workflows/ci-backend.yml     .github/workflows/ci-frontend.yml
.github/dependabot.yml               .gitleaks.toml (or git-secrets config)
docs/deployment/BRANCH_PROTECTION.md (settings to apply the day the repo exists)
docs/deployment/CD_PLAN.md           (stub stages per 03 §12, activated in P18)
```

**Expected architecture**
- `ci-backend.yml` (paths: `backend/**`): JDK 17 (Corretto) + `~/.m2` cache → `./mvnw verify` (unit+IT via Testcontainers — ubuntu runners have Docker) → JaCoCo report + 70 % changed-lines check → OWASP Dependency-Check (fail high/critical) → upload OpenAPI artifact from springdoc build step.
- `ci-frontend.yml` (paths: `frontend/**`, added when P07 lands; author now, `if: hashFiles('frontend/package.json')` guard): Node LTS + cache → `npm ci` → lint → typecheck → `npm test` → `npm run build` → `npm audit --audit-level=high`.
- Both: gitleaks step; concurrency group per-branch; `workflow_dispatch` enabled.
- Dependabot: weekly, maven + npm + github-actions ecosystems.
- `BRANCH_PROTECTION.md`: `main` + `dev` require PR, 1 approval, both workflows as required checks, no force-push, linear history.

**Testing requirements**: workflow YAML validated (actionlint or dry parse); once remote exists — a `test: ci wiring` PR shows both workflows green and required.

**Definition of Done**
- [ ] Workflows + configs authored, lint-clean, committed (user-approved messages).
- [ ] `BRANCH_PROTECTION.md` and `CD_PLAN.md` complete enough that applying them is mechanical.
- [ ] Post-G-PUSH addendum executed when possible: test PR green, protection applied, screenshot/output evidence filed.

~~~~


## SOURCE: projects/baiti/docs/blueprint/08_ai_packets/PACKET_07_frontend_shell.md

SHA256 of original: 457218b80eb4b910f19dee1cc700a87e73f9740f442959865b51006bb96c67af

~~~~text
# P07 — Frontend Shell

**Objective**: A production-shaped React shell: auth (memory access token + silent-refresh cookie flow), routing with guards, generated API types, i18n, testing rig — ending with a real login against the P05 backend.

**Gate on entry: G-ANEP** — do not begin without the recorded meeting outcome (`meeting/05_OUTCOME.md`): frontend ownership + stack ratification. If Anep owns frontend, this packet is his onboarding vehicle; pair-execute.

**Scope**
- In: scaffold, tooling, auth flow, layout shell, login page, dashboard placeholder, type generation, MSW test rig.
- Out: all domain screens (module packets).

**Dependencies**: P05 (live auth endpoints). **References**: `meeting/04_REACT_REFRESHER.md` (canonical idioms), 03_ARCHITECTURE §5/§7.4, 05_QUALITY §7–8.

**Files to create**
```
frontend/  (npm create vite@latest -- --template react-ts)
├── package.json  vite.config.ts  tsconfig.json  tailwind.config.js  .eslintrc  .prettierrc
├── src/main.tsx  src/App.tsx (QueryClientProvider + RouterProvider + i18n init)
├── src/api/client.ts            # axios: baseURL VITE_API_URL, withCredentials, X-Tenant-Slug (dev)
├── src/api/types.gen.ts         # GENERATED — never hand-edited
├── src/stores/auth.ts           # Zustand, NOT persisted: user, accessToken, permissions
├── src/router.tsx  src/components/{ProtectedRoute,Can}.tsx
├── src/components/layout/AppShell.tsx   # nav (permission-filtered), header, <Outlet/>
├── src/pages/{Login,Dashboard,ForcedPasswordChange}.tsx
├── src/i18n/{index.ts,en.json}
├── src/lib/queryClient.ts  src/hooks/useAuth.ts
├── tests/setup.ts  src/mocks/{handlers.ts,server.ts}   # MSW from OpenAPI examples
└── scripts: "generate:api": openapi-typescript ../backend/openapi.json -o src/api/types.gen.ts
```

**Expected architecture**
- Auth flow (03 §7.4): login sets access token in memory + server sets refresh cookie; axios request interceptor attaches `Authorization`; response interceptor on 401 → single-flight `POST /api/auth/refresh` (cookie) → retry once → else logout+redirect. App boot: silent refresh attempt before rendering protected tree.
- `<Can permission="BILL_MANAGE">` reads claims from the store; UI-only convenience (FR-RBAC-03 note in code).
- `must_change_password` users are force-routed to `ForcedPasswordChange`.
- ESLint: `no-literal-strings` on JSX (05 §8), react-hooks rules, no-`any` warning; all copy in `en.json`.
- Accessibility per 05 §7 from the first screen (labelled inputs, focus ring, keyboard path).

**Testing requirements**
- Vitest+RTL: login form Zod validation; interceptor refresh-then-retry (MSW); logout on refresh failure; ProtectedRoute redirect; `<Can>` gating; forced-password-change routing.
- Manual evidence: browser login round-trip against dev backend, per `docs/ai-context/06_TESTING_EVIDENCE/browser_verification.md` Phase-5 flow table (all six rows).

**Definition of Done**
- [ ] `npm run lint && npm run typecheck && npm test && npm run build` all green (captured).
- [ ] Login → dashboard → refresh (wait/force) → logout works against local backend; evidence filed.
- [ ] `types.gen.ts` produced by script, not hands; no string literals in JSX outside i18n.
- [ ] Commits user-approved.

~~~~


## SOURCE: projects/baiti/docs/blueprint/08_ai_packets/PACKET_08_property.md

SHA256 of original: 45b936b77c8181c59d26cc91a91483aac8c800180f823d86922e28cbc7243e2d

~~~~text
# P08 — Property Module (blocks, units)

**Objective**: First domain module end-to-end; deliberately the simplest — it proves the module pattern (README §3) before the heavyweights.

**Scope**
- In: blocks CRUD, units CRUD, delete-restriction rules, occupancy status field (manual set v1.0; auto-hook lands in P09), Admin screens.
- Out: residents (P09); bulk unit import (backlog).

**Dependencies**: backend P05 · frontend P07. **Requirements**: FR-PROP-01…04 · matrix rows `BLOCK_MANAGE`, `UNIT_MANAGE`, `UNIT_READ_ALL`.

**Files to create** — backend `my.baiti.property/`: `BlockService`, `UnitService`, `BlockController` (`/api/blocks`), `UnitController` (`/api/units`), dto records ×6; tests `PropertyModuleIT`. Frontend: `pages/property/{BlocksPage,UnitsPage}.tsx`, `components/property/{BlockForm,UnitForm,UnitsTable}.tsx`, `hooks/useBlocks.ts`, `useUnits.ts` + Vitest specs.

**Expected architecture** (deltas from README §3 pattern)
- `DELETE /api/blocks/{id}` with units ⇒ 409 problem+json (FR-PROP-03); same for units with residents (guard exists now, becomes reachable in P09).
- Unit list: filter by block, status; sorted by block/unit_no; `UNIQUE(tenant_id, block_id, unit_no)` violation surfaces as 409 with field error.
- Journey J1 steps 2–3 are the UI acceptance script.

**Testing requirements**: README §3 module set — including the cross-tenant probe (tenant A queries B's block id ⇒ 404) and matrix rows (Manager: read-only; Resident/Guard: as per grid; Guard sees unit numbers only via the read endpoint's slim projection).

**Definition of Done**: README §3 module DoD + J1 (blocks/units portion) browser evidence.

~~~~


## SOURCE: projects/baiti/docs/blueprint/08_ai_packets/PACKET_09_people.md

SHA256 of original: 759ab1e9086affe95fdd6aae563eff1d882e6533a6115c926cf6f278b6fd6ebe

~~~~text
# P09 — People Module (user admin, residents, family members)

**Objective**: The tenant's human graph: staff/resident user accounts, resident registration bound to units, family members, move-out lifecycle, and the automatic unit-occupancy hook.

**Scope**
- In: user management (FR-RBAC-05), residents CRUD + move-out (FR-RES-01…04), family members (FR-RES-03), occupancy auto-status (FR-PROP-04), role-assignment editing screens.
- Out: password reset by email (FR-AUTH-07, v1.x with the email channel); bulk import.

**Dependencies**: P08. **Requirements**: FR-RBAC-01/02/05, FR-RES-01…04 · matrix rows `USER_MANAGE`, `ROLE_MANAGE`, `RESIDENT_MANAGE`, `RESIDENT_READ_ALL`, `FAMILY_MANAGE_OWN`.

**Files to create** — backend `my.baiti.people/`: `UserAdminService`, `UserAdminController` (`/api/users`), `RoleController` (`/api/roles` — list + permission-assignment editing within tenant, `is_system` roles undeletable), `ResidentService`, `ResidentController` (`/api/residents`), `FamilyMemberController` (nested `/api/residents/{id}/family-members`), DTOs; tests `PeopleModuleIT`, `OwnScopeIT`. Frontend: `pages/people/{UsersPage,RolesPage,ResidentsPage,ResidentDetailPage}.tsx`, forms/tables/hooks + specs.

**Expected architecture** (deltas)
- Creating a user: Admin supplies name/email/role; temp password generated, `must_change_password=true`; response returns the temp password exactly once (never logged). Deactivation revokes refresh-token family (calls P05 `RefreshTokenService`).
- Resident creation may link an existing user or none (04 §4.4 nullable `user_id`); linking enforces the one-active-residency partial unique — violation ⇒ 409 with a domain message.
- Move-out (FR-RES-04): status → `MOVED_OUT`, linked portal access decision (deactivate user if their only residency), occupancy hook re-evaluates unit → `VACANT` when no active residents remain; assign hook sets `OCCUPIED` (FR-PROP-04 lands here where residents exist).
- Family members: `FAMILY_MANAGE_OWN` means a Resident manages only their own resident record's family — own-scope predicate via `ResidentScopeGuard` (P05c).
- Events: `USER_CREATED/DEACTIVATED`, `RESIDENT_MOVED_OUT` → audit (always) — no notifications in this module.

**Testing requirements**: README §3 set, plus: temp-password flow (login forces change); deactivated user's refresh rejected; one-active-residency conflict; occupancy transitions both ways; own-scope proof (Resident A cannot touch Resident B's family within the same tenant); `is_system` role deletion ⇒ 409.

**Definition of Done**: README §3 module DoD + journey J1 completed end-to-end in browser (Admin builds property, staff, first resident; that resident logs in and sees their unit) with evidence filed.

~~~~


## SOURCE: projects/baiti/docs/blueprint/08_ai_packets/PACKET_10_finance.md

SHA256 of original: 2e8f4676d5fd2082946e96ce9d429f259f799cee2be41cb7a52921d96e12741e

~~~~text
# P10 — Finance Module (payment methods, bills, payments)

**Objective**: The money trail: issue bills, record immutable payments with proof upload, correct balances under concurrency, resident self-service views. Financial correctness bugs are SEV-1 by definition.

**Scope**
- In: payment methods CRUD (FR-FIN-05), bills issue/cancel/list (FR-FIN-01), payments record/list (FR-FIN-02/03), resident views (FR-FIN-04), `StorageService` + local-FS implementation (first consumer), money-handling rules (FR-FIN-06).
- Out: overdue job + arrears view (FR-FIN-07 → P17), gateways (FR-FIN-08), refunds/compensating-entry UI (backlog — model supports it).

**Dependencies**: P09. **Requirements**: FR-FIN-01…06 · matrix rows `BILL_MANAGE`, `BILL_READ_ALL/OWN`, `PAYMENT_RECORD`, `PAYMENT_READ_OWN`, `PAYMENT_METHOD_MANAGE`.

**Files to create** — backend `my.baiti.finance/`: `PaymentMethodController` (`/api/payment-methods`), `BillService`, `BillController` (`/api/bills`), `PaymentService`, `PaymentController` (`/api/bills/{id}/payments` create; `/api/payments` reads), DTOs; `my.baiti.common/storage/{StorageService,LocalStorageService}.java` + upload config; tests `FinanceModuleIT`, `PaymentConcurrencyIT`. Frontend: `pages/finance/{BillsPage,BillDetailPage,MyBillsPage,PaymentMethodsPage}.tsx`, `components/finance/{BillForm,PaymentForm(with file input),BillStatusChip}.tsx`, hooks + specs.

**Expected architecture** (deltas)
- **Balance invariant** (04 §4.5): `PaymentService.record()` opens the transaction, `SELECT … FOR UPDATE` the bill, validates status payable + `amount_paid ≤ outstanding`, inserts payment, recomputes bill status — all-or-nothing. Overpay ⇒ 409 problem+json with `outstandingBalance` in detail.
- Payments append-only: no update/delete endpoints; controller layer doesn't even map them (DB grants already revoke — P03).
- `BigDecimal` end-to-end; JSON serialises amounts as strings; TS side never does float arithmetic (display only) — FR-FIN-06.
- Duplicate bill (unit+month+type) ⇒ 409. Cancel requires reason; paid bills uncancellable ⇒ 409.
- Proof upload: multipart ≤ 5 MB, jpg/png/pdf allowlist (magic-bytes check, not extension only), stored via `StorageService` under generated key; download endpoint streams with fixed content-type + `Content-Disposition: attachment`; own-scope enforced (a resident downloads only own proofs).
- Events: `BILL_CREATED` → notification to the unit's active residents (FR-NOT-01) + audit; `PAYMENT_RECORDED` → audit + notification to payer.

**Testing requirements**: README §3 set, plus: **`PaymentConcurrencyIT`** — two parallel payments against the same nearly-paid bill (executor + latch): exactly one succeeds, balance never negative, statuses consistent. Partial→exact-cover→PAID progression; upload rejection matrix (size/type/spoofed magic bytes); resident sees own units' bills only; Manager cancel/paid rules.

**Definition of Done**: README §3 module DoD + journey J2 end-to-end in browser (issue → notify → resident views → record with proof → PAID) evidenced; concurrency test green in CI mode (not just locally).

~~~~


## SOURCE: projects/baiti/docs/blueprint/08_ai_packets/PACKET_11_complaints.md

SHA256 of original: 280c496b1431a5ae9cf0b8e52d67c7f40f4c1ef68dde5b2efb8a60cced95dbff

~~~~text
# P11 — Complaints Module (categories, complaints, update trail)

**Objective**: The resident-facing workflow flagship: submit → triage → resolve → close, with a complete visible trail and notification fan-out. First full state-machine module — its transition-guard pattern is the template P12/P14 reuse.

**Scope**
- In: categories CRUD (FR-CMP-05), submission (FR-CMP-01), lifecycle + updates trail (FR-CMP-02/03), notifications (FR-CMP-04), resident + staff screens.
- Out: photo attachments on complaints (backlog — StorageService exists; keep the door open in DTO design), SLA timers.

**Dependencies**: P09 (residents). **Requirements**: FR-CMP-01…05 · matrix rows `COMPLAINT_CREATE_OWN`, `COMPLAINT_READ_OWN/ALL`, `COMPLAINT_PROGRESS`, `COMPLAINT_CATEGORY_MANAGE`.

**Files to create** — backend `my.baiti.complaints/`: `ComplaintCategoryController` (`/api/complaint-categories`), `ComplaintService` (+ `ComplaintStateMachine` guard class), `ComplaintController` (`/api/complaints`, `POST /api/complaints/{id}/updates`), DTOs; tests `ComplaintModuleIT`, `ComplaintStateMachineTest` (pure unit). Frontend: `pages/complaints/{MyComplaintsPage,SubmitComplaintPage,ComplaintQueuePage,ComplaintDetailPage(trail timeline)}.tsx`, components/hooks + specs.

**Expected architecture** (deltas)
- State machine per 02 §4.4 exactly (OPEN/IN_PROGRESS/RESOLVED/CLOSED/REJECTED + resident reopen RESOLVED→IN_PROGRESS and resident close of own RESOLVED). Guard = pure function `(current, target, actorRole, isOwner) → allowed`; unit-tested exhaustively (whole matrix), service consults it; illegal ⇒ 409.
- Every transition = one `complaint_updates` row (updated_by, message mandatory on REJECTED and RESOLVED, resulting status) in the same transaction.
- Submission auto-derives resident + unit from the caller's residency (Resident role); staff may submit on behalf with explicit residentId (`COMPLAINT_PROGRESS` holders).
- Notifications (02 §4.4): OPEN → all Manager-role users; every other transition → the complaint's resident. Via P05 event listeners; tenant travels in the event (I-8 pattern).
- List endpoints: staff queue filterable (status, category, block); resident sees own only; detail includes the full trail ordered asc.

**Testing requirements**: README §3 set, plus: full transition matrix (legal + illegal × roles, driven by the unit-tested guard, spot-checked in slice tests); trail completeness (N transitions ⇒ N update rows); notification fan-out counts per transition; own-scope (resident B can't read resident A's complaint in same tenant ⇒ 404).

**Definition of Done**: README §3 module DoD + journey J3 end-to-end in browser evidenced (submit → notify → progress → resolve → confirm close, trail visible throughout).

~~~~


## SOURCE: projects/baiti/docs/blueprint/08_ai_packets/PACKET_12_maintenance.md

SHA256 of original: 63e3a896e5eb508d68b32147ede2dacaf6733f093e0ef2a852d33b0d8d5b5d03

~~~~text
# P12 — Maintenance Module (requests & queue)

**Objective**: Work-order flow reusing P11's state-machine template: raise → approve → do → complete, with a priority-aware staff queue.

**Scope**
- In: requests CRUD-lite (FR-MNT-01), lifecycle (FR-MNT-02), staff queue with filters (FR-MNT-03), notifications on transitions.
- Out: assignment-to-contractor, scheduling, cost tracking (all backlog).

**Dependencies**: P09 (and P11 first is strongly recommended — copy its guard pattern). **Requirements**: FR-MNT-01…03 · matrix rows `MAINTENANCE_CREATE_OWN/READ_OWN/READ_ALL/PROGRESS`.

**Files to create** — backend `my.baiti.maintenance/`: `MaintenanceService` + state guard, `MaintenanceController` (`/api/maintenance-requests`, `POST …/{id}/transition`), DTOs; tests `MaintenanceModuleIT`, guard unit test. Frontend: `pages/maintenance/{MyRequestsPage,RequestQueuePage,RequestDetailPage}.tsx` + form with priority select, hooks, specs.

**Expected architecture** (deltas)
- States `PENDING → APPROVED → IN_PROGRESS → COMPLETED`, `PENDING → REJECTED` (02 §4.4 note); rejection message mandatory.
- Resident raises against own unit (auto-derived residency, as P11); staff on-behalf allowed.
- Queue: filter status/priority/block, default sort priority desc then age; pagination standard.
- Transitions notify the requester; creation notifies Managers. Audit on all transitions.

**Testing requirements**: README §3 set + transition matrix + queue filter/sort correctness + own-scope proof.

**Definition of Done**: README §3 module DoD; browser evidence of raise→approve→complete round-trip with notifications visible.

~~~~


## SOURCE: projects/baiti/docs/blueprint/08_ai_packets/PACKET_13_dashboards_observability.md

SHA256 of original: 5c940099f6ec4065a9d681da4cb6f087d298b8cb4064a7e03ccc106c89b99152

~~~~text
# P13 — Dashboards & Observability Hardening

**Objective**: Role dashboards over the accumulated data, plus the observability the runbook depends on — closing milestone M4 into M5.

**Scope**
- In: role-based dashboard (counts/aggregates), Micrometer custom metrics (05 §9 list), log-correlation polish, k6 scripts + recorded baseline, the "< 2 min trace drill".
- Out: external Grafana/alerting infrastructure (P18 wires the target platform's version); report exports.

**Dependencies**: P10, P11, P12.

**Files to create** — backend `my.baiti.dashboard/`: `DashboardService`, `DashboardController` (`GET /api/dashboard` — role-shaped payload), custom metric registrations (`baiti_login_failures_total`, `baiti_listener_failures_total`, `baiti_rls_missing_context_total`); `perf/k6/{load.js,stress.js,soak.js}` + `perf/README.md`. Frontend: `pages/Dashboard.tsx` replaces placeholder — stat cards + recent-activity list per role. Docs: `docs/testing/PERF_BASELINE.md`, `docs/deployment/OBSERVABILITY_RUNBOOK.md` (trace-drill procedure).

**Expected architecture (deltas)**
- One endpoint, role-shaped response (not per-role endpoints): Admin/Manager → open complaints, pending maintenance, unpaid/overdue bills, occupancy %; Resident → my outstanding balance, my open items; Guard (v1.0) → placeholder pending P16. Aggregates are plain indexed queries under RLS (02 §6.3) — measure, don't cache.
- MDC/`X-Request-Id` verified end-to-end (client sends none ⇒ generated; response echoes).
- k6 per 06 §7 with the seeded-volume script; baseline numbers committed.

**Testing requirements**: slice tests per role payload (counts match seeded fixtures); matrix rows for the endpoint; k6 targets met (06 §7); drill rehearsal: given a dashboard requestId from the browser, produce the full log trace — timed, documented.

**Definition of Done**: README §3 DoD where applicable + `PERF_BASELINE.md` filled with real numbers + drill ≤ 2 min evidenced + dashboards demonstrated per role in browser.

~~~~


## SOURCE: projects/baiti/docs/blueprint/08_ai_packets/PACKET_14_facilities.md

SHA256 of original: 833f4b2c1fc204a9bac31536b361393ff58fbc2ebaac1f04aa956889566495ed

~~~~text
# P14 — Facilities Module (v1.x)

**Objective**: Facility catalogue + race-safe slot booking with approval workflow.

**Scope**: facilities CRUD (FR-FAC-01); bookings create/cancel/list (FR-FAC-02); approval flow (FR-FAC-03); resident + staff screens. Out: recurring bookings, deposits/charges, calendars beyond a simple day view.

**Dependencies**: P18 (v1.x epic) — technically only P09. **Requirements**: FR-FAC-01…03 · matrix rows `FACILITY_*`, `BOOKING_*`.

**Files** — backend `my.baiti.facilities/`: `FacilityController` (`/api/facilities`), `BookingService`, `BookingController` (`/api/facility-bookings`, `POST …/{id}/approval`), state guard, DTOs, `FacilityModuleIT` + `BookingRaceIT`. Frontend: `pages/facilities/{FacilitiesPage,BookFacilityPage,MyBookingsPage,BookingApprovalsPage}.tsx` + hooks/specs.

**Architecture deltas**: slot double-booking is settled by the partial unique index (04 §4.7) — the service catches the constraint violation and answers 409 `SLOT_TAKEN`; **no** pre-check-then-insert as the only guard. States per 02 §4.5; cancel by booker only before slot start; approval records `approved_by`. Notifications: decision → booker. Facility status `MAINTENANCE/CLOSED` blocks new bookings (409) but not history.

**Testing**: README §3 set + `BookingRaceIT` (parallel same-slot bookings ⇒ exactly one PENDING) + state matrix + own-scope (see/cancel own only) + facility-status blocking.

**DoD**: README §3 module DoD + browser evidence of book → approve → conflict-reject round-trip.

~~~~


## SOURCE: projects/baiti/docs/blueprint/08_ai_packets/PACKET_15_community.md

SHA256 of original: 0f393510c88f8df8f5ab177dfffa21901e8a5a7d07eca03c91dc0a3fb4fa4fd8

~~~~text
# P15 — Community Module (announcements, events) (v1.x)

**Objective**: One-to-many communication: targeted announcements with attachments, and an events listing.

**Scope**: announcements CRUD + audience targeting (FR-COM-01); events CRUD (FR-COM-02); resident feed + staff composer screens. Out: comments/reactions, RSVPs, push/email fan-out (channel interface only).

**Dependencies**: P18 epic gate — technically P09 (+P10's `StorageService` for attachments). **Requirements**: FR-COM-01/02 · matrix rows `ANNOUNCEMENT_*`, `EVENT_*`.

**Files** — backend `my.baiti.community/`: `AnnouncementController` (`/api/announcements`), `EventController` (`/api/events`), services, DTOs, `CommunityModuleIT`. Frontend: `pages/community/{FeedPage,ComposeAnnouncementPage,EventsPage,ManageEventsPage}.tsx` + hooks/specs.

**Architecture deltas**: audience filter is a server-side predicate from the caller's residency type — `ALL`, or `OWNERS`/`TENANTS` matching `resident_type` (staff see everything); enforced in the query, not the UI. Attachment via `StorageService` (5 MB, jpg/png/pdf — same rules as P10). Events validation `end_date ≥ start_date` (DB CHECK + Bean Validation); feed sorted `posted_at desc`, events by `start_date` with past/upcoming split.

**Testing**: README §3 set + audience-targeting proofs (owner sees OWNERS, tenant-occupant doesn't; and vice versa) + attachment rules + date validation.

**DoD**: README §3 module DoD + browser evidence: targeted announcement visible to the right resident and invisible to the other type.

~~~~


## SOURCE: projects/baiti/docs/blueprint/08_ai_packets/PACKET_16_visitors.md

SHA256 of original: 0e9fde20ad5f7ea1438975ff8ccedd2ce7755bb7b615537ae9956c32c75e21cc

~~~~text
# P16 — Visitors Module (v1.x)

**Objective**: Guardhouse operations: resident pre-registration with single-use codes, gate check-in/out, live on-site list — journey J4.

**Scope**: pre-registrations (FR-VIS-01/04); code verification + check-in, walk-ins, exit stamping, on-site list (FR-VIS-02/03); Guard console UI + resident pre-reg screens. Out: QR codes, badge printing, blocklists.

**Dependencies**: P18 epic gate — technically P09. **Requirements**: FR-VIS-01…04 · matrix rows `VISITOR_*`.

**Files** — backend `my.baiti.visitors/`: `PreRegistrationService` (+ code generator), `PreRegistrationController` (`/api/visitor-pre-registrations`), `VisitorService`, `VisitorController` (`/api/visitors`, `POST /api/visitors/check-in` {approvalCode|walk-in payload}, `POST /api/visitors/{id}/check-out`, `GET /api/visitors/on-site`), DTOs, `VisitorModuleIT`. Frontend: `pages/visitors/{PreRegisterPage,MyVisitorsPage,GuardConsolePage(on-site list + code entry),WalkInForm}.tsx` + hooks/specs.

**Architecture deltas**: approval code = 8-char unambiguous alphabet (no 0/O/1/I), unique per tenant (04 §4.7), generated server-side, shown to the resident once; verification path: code valid ∧ status PENDING ∧ visit_date = today ⇒ create `visitors` row (entry_time now, `pre_registration_id` linked) + mark pre-reg USED — one transaction; wrong-date/used/unknown ⇒ 404-shaped generic failure (no code oracle). Nightly expiry marks stale PENDING → EXPIRED (simple scheduled job — the pattern P17 generalises). Guard reads are slim projections (name + unit; SRS §8.5). Check-out sets exit_time with the 04 §4.7 CHECK sanity.

**Testing**: README §3 set + single-use proof (second check-in with same code fails) + date-window proof + on-site list correctness (partial index path) + Guard-projection field-level assertion (no phone/email in payload) + code non-enumerability (generic failures).

**DoD**: README §3 module DoD + J4 browser evidence from both sides (resident pre-registers → guard checks in/out).

~~~~


## SOURCE: projects/baiti/docs/blueprint/08_ai_packets/PACKET_17_notification_centre.md

SHA256 of original: c52722f88611577728de54217b267f2c409891cb6a68dbe3474a1790a38c903e

~~~~text
# P17 — Notification Centre & Scheduled Jobs (v1.x)

**Objective**: Surface the notification records accumulated since P05 (bell + centre), add the overdue-bills job, and formalise the channel interface with an email stub.

**Scope**: notification list/mark-read/unread-badge (FR-NOT-02); `NotificationChannel` SPI + `LogOnlyEmailChannel` stub (FR-NOT-03); overdue job + arrears view (FR-FIN-07); scheduled-job infrastructure (also hosting P16's expiry job). Out: real SMTP/SMS delivery, user notification preferences, digests.

**Dependencies**: P18 epic gate — technically P10. **Requirements**: FR-NOT-01…03, FR-FIN-07 · matrix row `NOTIFICATION_READ_OWN`.

**Files** — backend `my.baiti.system/`: `NotificationController` (`/api/notifications`, `POST …/{id}/read`, `POST …/read-all`, `GET …/unread-count`), `channel/{NotificationChannel,LogOnlyEmailChannel}.java`, `jobs/{ScheduledJobConfig,OverdueBillsJob}.java`; `finance`: arrears query + `GET /api/bills/arrears`; tests `NotificationCentreIT`, `OverdueJobIT`. Frontend: `components/layout/NotificationBell.tsx` (badge = unread-count polling via TanStack Query interval), `pages/NotificationsPage.tsx` + hooks/specs.

**Architecture deltas**: jobs iterate tenants explicitly and set tenant context per tenant (ThreadLocal doesn't exist in schedulers — reuse the I-8 event pattern: context set → work → clear, per tenant loop); `OverdueBillsJob` nightly: UNPAID past due ⇒ OVERDUE + notification to unit residents — idempotent (re-run changes nothing). `ScheduledLock` (shedlock) if the platform ever runs 2 replicas — note, not build, unless replicas exist. Channel SPI: `send(Notification)` — in-app writer is one implementation; email stub logs a structured line (proves the seam, delivers nothing).

**Testing**: README §3 set + job idempotency + job tenant-scoping proof (two tenants' overdue bills each notified under own tenant — I-8 for schedulers) + mark-read own-scope (user A can't read/mark user B's) + badge count correctness.

**DoD**: README §3 module DoD + browser evidence of bell badge → centre → mark read + an overdue transition produced by a clock-forced job run.

~~~~


## SOURCE: projects/baiti/docs/blueprint/08_ai_packets/PACKET_18_deployment.md

SHA256 of original: a76cc01449cfbe9418633c720b07b8b813885aa23bade58f1205eae2e06493b6

~~~~text
# P18 — Deployment & Go-Live

**Objective**: BAiTI v1.0 serving real traffic on the chosen target with backups, rollback, and a runbook — the M6 milestone.

**Scope**
- In: Dockerfiles, target provisioning (staging + prod), env/secrets wiring, DB bootstrap on target, backup automation, restore + rollback rehearsals, runbook, go-live checklist execution, CD activation (from P06 stubs).
- Out: custom domains/white-labelling; multi-region; blue-green (documented as post-v1.0 — 05 §5).

**Dependencies**: P13 + M5 exit (perf/security/UAT evidence) + **decision D3 made** (03 §12 matrix; default recommendation Fly.io SG unless the user rules otherwise) + G-PUSH long since resolved.

**Files to create**
```
infra/Dockerfile.backend      # multi-stage: maven build → JRE-17 slim, non-root user
infra/Dockerfile.frontend     # build → nginx static (or platform static hosting)
infra/nginx.conf              # SPA fallback, gzip, cache headers, security headers
.github/workflows/cd.yml      # activate P06 stub: dev auto → staging/prod manual approval
docs/deployment/{DEPLOYMENT_GUIDE.md,RUNBOOK.md,GO_LIVE_CHECKLIST.md,BACKUP_RESTORE.md}
scripts/backup/{nightly_dump.sh, restore_drill.sh}
```

**Expected architecture (deltas)**
- Target bootstrap mirrors P01's role model: `baiti_migrator` owns schema, app runs as `baiti_app` — verify I-7 canary passes **on the target DB** (managed Postgres roles differ; this is where RR-2 bites in prod).
- Secrets via platform secret store; `.env.example` parity check scripted (missing var ⇒ deploy job fails).
- Tenant resolution flips to `SubdomainTenantResolver` (prod profile); wildcard DNS + TLS on the platform.
- Backups per 03 §13 (nightly dump, 30-day retention, off-site); `restore_drill.sh` restores latest into a scratch container + runs smoke suite.
- Runbook contents: start/stop/scale, log access, trace drill, JWT secret rotation, DB failover/restore, tenant onboarding SOP, incident severity ladder (root SOP §11 alignment).

**Testing requirements**: staging smoke = journeys J1–J3 scripted against staging with two fresh tenants; restore rehearsal executed with timing recorded (RTO proof); rollback rehearsal: deploy N-1 tag, verify health, re-deploy N; go-live checklist (06 §9 gates + 05 §5 items) signed off line-by-line with evidence links.

**Definition of Done**
- [ ] Prod up: health UP, isolation canary green on prod DB, seed-free (no synthetic tenants in prod).
- [ ] First real tenant onboarded via the runbook SOP.
- [ ] Backups observed running two consecutive nights; restore + rollback rehearsal evidence filed.
- [ ] `GO_LIVE_CHECKLIST.md` fully checked with links; `docs/ai-context/` updated to LIVE status.

~~~~


## SOURCE: projects/baiti/docs/blueprint/08_ai_packets/README.md

SHA256 of original: 46a3a4af278b45dac669a427674a3b87b314d7f3d74b4f9ded1b4fd1b4dc7097

~~~~text
# BAiTI — AI Implementation Packets · Protocol & Index

> **Blueprint document 8 of 9** | Produced: 2026-07-07
> A packet is a self-contained work order executable by any implementation AI (Claude, GPT, GLM, DeepSeek, Kimi, …). Execute packets **in dependency order**; never start a packet whose dependencies lack evidenced Definition of Done.

---

## 1. Executor Protocol (read before any packet)

1. **Read first, in order**: this file → your packet → the blueprint sections your packet cites. On conflict: blueprint (`docs/blueprint/`) beats every older doc in this repo (`00_REPOSITORY_INVENTORY.md §2`); your packet beats nothing — if the packet contradicts the blueprint, stop and log the deviation (rule 8).
2. **TDD is mandatory**: write the failing test named after the acceptance criterion, watch it fail, implement, watch it pass. No production code without a failing test first.
3. **Naming**: project BAiTI · package root `my.baiti` · app class `BaitiApplication`. Any occurrence of "MyComunity/my.comunity" in new code is a defect.
4. **Schema**: `04_DATABASE_DESIGN.md` is the only DDL source. Never generate columns from the PDF. The deviation register (04 §9) is normative.
5. **Scope discipline**: implement exactly the packet. No opportunistic refactors, no extra endpoints, no "while I'm here". Missing prerequisites = a blocked packet, not an improvised fix.
6. **Commit protocol** (CON-4): stage specific files → draft `type(scope): message` → present to user → user edits/approves → commit. **Never push. Never auto-commit.**
7. **Evidence**: DoD claims require captured command output (test run, curl, screenshot) in the PR/session notes; milestones additionally file to `docs/ai-context/06_TESTING_EVIDENCE/` (06_TESTING §10).
8. **Session end**: update `docs/ai-context/01_CURRENT_STATUS.md` + add a `docs/ai-context/02_SESSION_HISTORY/` entry (archive README rules). Log any deviation you had to make, labelled per the archive's status vocabulary (e.g. `ACCEPTED DEVIATION`).
9. **Guard rails**: never edit applied Flyway migrations · never hand-edit `frontend/src/api/types.gen.ts` · never commit secrets/`.env` · never weaken an I-test or authz-matrix row to make a build pass.

## 2. Packet Index

| Packet | Title | Size | Depends on | Gate |
|---|---|---|---|---|
| P00 | Environment verification | S | — | — |
| P01 | Repo bootstrap & governance | S | P00 | G-NAME |
| P02 | Backend skeleton | M | P01 | — |
| P03 | Database migrations V1–V28 | L | P02 | — |
| P04 | JPA entities & repositories | L | P03 | — |
| P05 | Security & tenancy core (5 slices) | XL | P04 | **G-RLS on exit** |
| P06 | CI/CD foundation | M | P05 | G-PUSH for remote |
| P07 | Frontend shell | L | P05 | **G-ANEP on entry** |
| P08 | Property module | M | P05 (BE) / P07 (FE) | — |
| P09 | People module | L | P08 | — |
| P10 | Finance module | L | P09 | — |
| P11 | Complaints module | L | P09 | — |
| P12 | Maintenance module | M | P09 | — |
| P13 | Dashboards & observability | M | P10–P12 | — |
| P18 | Deployment & go-live | L | P13 | D3 decided |
| P14 | Facilities module (v1.x) | L | P18 | — |
| P15 | Community module (v1.x) | M | P18 | — |
| P16 | Visitors module (v1.x) | L | P18 | — |
| P17 | Notification centre & jobs (v1.x) | M | P18 | — |

## 3. Common Pattern for Module Packets (P08–P12, P14–P17)

Module packets specify only their deltas; everything here applies to all of them.

**Backend slice (always first):**
1. DTO records (`Create…Request`, `…Response`, `Update…Request`) with Bean Validation, per idiom `meeting/03_SPRINGBOOT_REFRESHER.md §3.5`.
2. Service with business rules + state-machine guards (02_SYSTEM_ANALYSIS §4); `@Transactional` on writes; own-scope predicate for `*_OWN` permissions; invalid transition ⇒ 409; foreign/missing resource ⇒ 404.
3. Controller under `/api/<resource>`; `@PreAuthorize` authority per the access matrix (02 §8); pagination per 03_ARCHITECTURE §4.
4. Domain events for side-effects listed in the packet (audit always; notifications where 02 §4 says so).
5. Tests: slice tests (real PG) covering happy path, each validation failure class, each state transition (legal + illegal), authz matrix rows for every new endpoint, own-scope proof, **and one cross-tenant I-2-style probe for the new resource**.

**Frontend slice (after contract freeze):**
1. Regenerate `types.gen.ts` from the updated OpenAPI artifact.
2. TanStack Query hooks (`useX`, `useCreateX`…) — no `useEffect` fetching; mutations invalidate the right keys.
3. Pages/components per journey (02 §5) with RHF+Zod forms mirroring backend validation; `<Can>` gates actions; i18n keys only; WCAG checklist (05 §7).
4. Vitest: form validation behaviour, permission gating, one MSW-backed happy path per screen.

**Module DoD (all of):** backend + frontend tests green · coverage gates hold · isolation suite still green · OpenAPI diff non-breaking (or version note) · journey step demo evidence · access-matrix fixture updated · `docs/ai-context/` updated · user-approved commits.

~~~~


## SOURCE: projects/baiti/docs/blueprint/README.md

SHA256 of original: 9abec3c8513970c7cdd4572da012d2d435db8781d27dc540e06eca168179b16c

~~~~text
# BAiTI — Engineering Blueprint (Master Index)

> **Produced**: 2026-07-07 · **Project state**: pre-development, zero code
> **What this is**: the complete, implementation-ready engineering package for BAiTI (formerly MyComunity) — a multi-tenant SaaS condominium/community management platform. It was produced by a full discovery pass over every artifact in this repository and is designed so that any implementation AI (Claude, GPT, GLM, DeepSeek, Kimi, …) or human engineer can build the system safely and consistently.
> **Authority**: within this repository, `docs/blueprint/` supersedes all older planning documents (`MyComunity_PLAN.txt`, the PDF, `docs/ai-context/` planning facts) wherever they conflict — the ruling and the reasons are in `00_REPOSITORY_INVENTORY.md §2–3`.

---

## The Package

| # | Document | Answers |
|---|---|---|
| 0 | [00_REPOSITORY_INVENTORY.md](00_REPOSITORY_INVENTORY.md) | What exists, what contradicts what, which sources are canonical, which decisions are still open (D1–D7) |
| 1 | [01_SRS.md](01_SRS.md) | Business requirements · functional requirements (FR-…) with MoSCoW priorities · NFRs · constraints · assumptions · unknowns |
| 2 | [02_SYSTEM_ANALYSIS.md](02_SYSTEM_ANALYSIS.md) | Scope/non-goals · module map · use cases · workflow state machines · user journeys J1–J5 · data flows · integrations · **access-control matrix** |
| 3 | [03_ARCHITECTURE.md](03_ARCHITECTURE.md) | Stack + rationale · layering rules · API strategy · **normative multi-tenancy design (three layers, dual DB roles, fail-closed)** · auth · config · logging · caching/async · scalability · deployment matrix · DR · ADR index |
| 4 | [04_DATABASE_DESIGN.md](04_DATABASE_DESIGN.md) | The **normative schema**: 26 relations fully specified · ERD · corrected migration sequence V1–V28 · RLS DDL pattern · integrity rules · **PDF deviation register** |
| 5 | [05_QUALITY_ATTRIBUTES.md](05_QUALITY_ATTRIBUTES.md) | Performance budgets · scalability levers · **STRIDE threat model** · reliability · availability · maintainability · accessibility · i18n · observability · explicit trade-offs |
| 6 | [06_TESTING_STRATEGY.md](06_TESTING_STRATEGY.md) | Test pyramid · Testcontainers backbone · **tenant-isolation suite I-1…I-9 (release gate)** · authz-matrix testing · UAT · performance/stress · security testing · evidence rules |
| 7 | [07_IMPLEMENTATION_ROADMAP.md](07_IMPLEMENTATION_ROADMAP.md) | Epics → milestones M0–M7 · gates (G-NAME, G-RLS, G-ANEP, G-PUSH) · dependencies · consolidated risk register · estimates · rollback rules |
| 8 | [08_ai_packets/](08_ai_packets/README.md) | **19 executable work orders** P00–P18: objective, scope, dependencies, files, architecture, tests, Definition of Done — plus the executor protocol |

## How to Use This Package

**If you are an implementation AI starting work**: read `08_ai_packets/README.md` (the protocol), then execute **P00** (environment verification). Follow the packet order; respect the gates; never start a packet whose dependencies lack evidenced DoD.

**If you are Faisal/Anep reviewing**: read 01 (what we're building) → 02 §5 (the journeys) → 07 (the plan and the four decisions that gate it). The seven open decisions are consolidated in `00 §5` — three of them (D1 Anep outcome, D2 repo location, D3 deploy target) are the only things a human must resolve; everything else has a decided-but-reversible baseline.

**If a session is resuming cold**: follow `docs/ai-context/README.md` (unchanged) — then treat this blueprint as the planning source of truth.

## What Discovery Fixed (the reasons this package isn't just a re-format of the old plan)

1. **The "22-table" count was wrong** — the PDF holds 23 tables; final schema is 26 relations (00 §3.1, 04 §2).
2. **Eight additional PDF typos/name defects** beyond the old correction list, including `premission_id` and singular table names (04 §9 — complete register).
3. **The planned migration order was defective** — `refresh_tokens` was created *after* the RLS migration; internal numbering conflicted between plan sections. Fixed sequence: 04 §6.
4. **RLS would not have worked as planned** — PostgreSQL RLS does not bind table owners; no planning doc separated the Flyway role from the runtime role. Fixed with dual roles + `FORCE ROW LEVEL SECURITY` + a permanent CI canary (03 §6.2, RR-2).
5. **`SET LOCAL` semantics** — the planned "interceptor" was a no-op design outside transactions; replaced with a pool-safe `TenantAwareDataSource` set/reset pattern (03 §6.3).
6. **`payments.payment_method` free-text** normalized to an FK (04 §4.5).
7. **Missing engineering artifacts the 2026-05-19 audit demanded** now exist: SRS, use cases, journeys, access-control matrix, STRIDE threat model, env-var inventory, test pyramid + UAT plan, deployment/rollback/DR plans, and the AI packets.

## Ground Rules Carried Everywhere (non-negotiable)

- Multi-tenant isolation proven before feature work (**G-RLS**); isolation suite green forever.
- TDD on all implementation; evidence before any "done" claim.
- Commit protocol: draft → user reviews/edits → commit; **never push without explicit instruction**.
- No secrets in the repo; synthetic data only (PDPA).
- Applied migrations are immutable; the deviation register (04 §9) is law for schema spelling.
- BAiTI naming in every new artifact (`baiti` / `my.baiti` / `BaitiApplication`).

~~~~


## SOURCE: projects/baiti/docs/plans/EXECUTION_PLAN_v1.md

SHA256 of original: fc61a54072b6b451b5d82d0ab1dcc1391ad814baf6226995bf2040c1565fce7c

~~~~text
# BAiTI — Master Execution Plan v1

> **Document type**: Master implementation specification (execution plan export)
> **Produced**: 08 July 2026, at cross-model migration point
> **Audience**: any AI model or engineer continuing this project with ZERO access to prior conversations
> **Authority**: this plan and the committed blueprint (`docs/blueprint/`) are jointly authoritative. Where this plan cites a blueprint section, that section is the normative detail (full DDL, full permission grid, full test lists); this plan is the complete map of WHAT to execute, in WHAT order, under WHICH gates. Both are in the repository — nothing needed to continue exists outside it.
> **Module count**: the programme has exactly **19 implementation modules (packets P00–P18)** across **7 epics (E1–E7)** and **8 milestones (M0–M7)**. All 19 are documented below. Do not merge, skip, or reorder them except as the dependency rules allow.

---

## 1. Executive Overview

BAiTI (formerly MyComunity) is a multi-tenant SaaS condominium/community management platform. One deployment serves N communities ("tenants" = condos); each tenant's data is isolated at three independent layers (JWT claim → Hibernate `@TenantId` filter → PostgreSQL row-level security under a forced, non-owner runtime role). Product modules: tenancy, auth/RBAC, property, residents/family, finance, complaints, maintenance, facilities, community, visitors, notifications, audit.

**Current execution position (08 July 2026)**: P00 (environment) and P01 (repo bootstrap) are COMPLETE at commits `467d574` and `3525b39` on `main`. **Next module: P02 (backend skeleton)**, preceded by two recorded P01 leftovers (Docker daemon verification; folder rename — see §16 item 0 and `CURRENT_MODULE_STATE.md`). Zero application code exists yet; that is correct for this stage.

**How to continue**: read root `CLAUDE.md`, then `docs/ai-context/README.md` → `01_CURRENT_STATUS.md` → `CURRENT_MODULE_STATE.md` → `docs/blueprint/08_ai_packets/README.md` (binding executor protocol) → this plan §9 for order → the packet file for the module you are executing.

## 2. Engineering Objectives

1. **BR-1 Isolation as product**: N tenants per deployment, zero cross-tenant visibility, provable by permanent tests (the isolation suite is a release gate forever).
2. **BR-2 Money trail**: bills → payments → receipts with transactional integrity; `NUMERIC`/`BigDecimal` end-to-end; payments append-only.
3. **BR-3/BR-4 Resident self-service + staff RBAC**: complaints, maintenance, bookings, visitors behind granular method-level permissions.
4. **BR-5 Accountability**: append-only activity log for security-relevant actions.
5. **BR-6 Portfolio-grade discipline**: TDD mandatory, CI-gated coverage (backend ≥ 70 %, frontend ≥ 60 % changed lines), evidence before every done-claim.
6. **BR-7 PDPA**: no real personal data in repo/seeds/logs, ever.
7. **BR-8 Kept-open doors**: React Native client, payment gateway, BM language — enabled by design, not built in v1.0.

Full requirement catalogue with stable IDs (FR-…/NFR-…): `docs/blueprint/01_SRS.md`. Those IDs are referenced by packets and tests; never renumber.

## 3. Architectural Principles (non-negotiable)

1. **Modular monolith in a monorepo** — one Spring Boot deployable (`backend/`, package-by-feature under `my.baiti`), one React SPA (`frontend/`), boundaries enforced by ArchUnit tests, cross-package calls through service interfaces only.
2. **Shared-schema multi-tenancy**: every domain table carries `tenant_id UUID NOT NULL REFERENCES tenants(id)`; isolation via RLS policy `tenant_id = current_setting('app.current_tenant', true)::uuid` with `USING` and `WITH CHECK`, `ENABLE` + `FORCE ROW LEVEL SECURITY` on all 24 tenant tables.
3. **Dual database roles**: Flyway runs as `baiti_migrator` (schema owner); the application pool runs as `baiti_app` (`NOBYPASSRLS`). RLS does not bind table owners — collapsing these roles silently voids all isolation. Roles are created by infra bootstrap (`infra/db-init/01_roles.sh`), never by migrations.
4. **Fail-closed tenant propagation**: `TenantAwareDataSource` wraps Hikari — on borrow it runs `set_config('app.current_tenant', <uuid>, false)` or `RESET`; proxied `close()` always `RESET`s before pool return. Unset context ⇒ RLS predicate NULL ⇒ zero rows / rejected writes. (`SET LOCAL` is a no-op outside transactions — do not "simplify" to it.)
5. **Cross-tenant responses are 404, never 403** (no existence oracle).
6. **TDD always**; tenancy/security code doubly so. Applied Flyway migrations are immutable; fixes are new versions; forward-fix only, no undo migrations.
7. **Schema truth**: `docs/blueprint/04_DATABASE_DESIGN.md` only — never the legacy PDF (its 11-entry deviation register at §9 is law; the PDF contains typos and a miscount).
8. **Contract-first frontend**: OpenAPI generated from code; `frontend/src/api/types.gen.ts` is generated, never hand-edited.
9. **Time**: `TIMESTAMPTZ`/`Instant` UTC in storage and API; `Asia/Kuala_Lumpur` at display. **IDs**: UUIDv4. **Enums**: TEXT + CHECK constraints, `@Enumerated(STRING)`.
10. **No secrets in the repo**; env vars only; `.env.example` is the contract (inventory: `docs/blueprint/03_ARCHITECTURE.md §8`).

## 4. Overall Execution Strategy (greenfield — there is no refactoring programme)

This is a from-zero build, so the "refactoring strategy" slot is occupied by the greenfield execution strategy: (a) **security-core-first sequencing** — the tenancy/auth core (P03–P05) lands and is proven before any feature module, because retro-fitting isolation is the project's named worst-case; (b) **packet execution** — each module is a self-contained work order with its own DoD, executed by exactly one agent-session at a time, ending in evidence and user-approved commits; (c) **vertical slices with real infrastructure** — Testcontainers PostgreSQL for all integration tests (RLS does not exist on H2/mocks); (d) **backend-then-frontend inside each feature module**, frontend consuming the frozen OpenAPI contract; (e) **decided-but-reversible baselines** — ambiguous product questions carry a recorded default (§14 decisions) so work never blocks on a stakeholder answer.

## 5. Complete Implementation Roadmap (milestones and integration checkpoints)

```
M0 ──▶ M1 ──▶ M2 ══[G-RLS]══▶ M3 ──▶ M4 ──▶ M5 ──▶ M6 (v1.0 LIVE) ──▶ M7 (v1.x)
 P00    P01–P03   P04–P05      P06,P07  P08–P12  P13+hardening  P18      P14–P17
```

| Milestone | Packets | Exit criteria (all evidenced) | Integration checkpoint |
|---|---|---|---|
| **M0** Environment | P00 | Toolchain verified, output in `docs/audits/PHASE0_VERIFICATION.md` | — | **STATUS: DONE** (Docker deferred — see §16 item 0) |
| **M1** Foundation | P01, P02, P03 | Repo governed + committed; `./mvnw verify` green incl. health test; all 28 migrations apply on Testcontainers; migration test green; ArchUnit baseline green | App boots against compose DB as `baiti_app` | P01 DONE; P02, P03 pending |
| **M2** Security core | P04, P05 | Entities+repos with smoke tests; login/refresh/logout/me; onboarding atomic+idempotent; **isolation suite I-1…I-9 green = gate G-RLS** | curl transcript of full auth round-trip on dev profile, two seeded tenants |
| **M3** Rails | P06, P07 | CI green on test PR (both workflows, required checks); branch protection; FE login → protected dashboard against local BE; generated types wired | First full-stack round-trip through the real contract |
| **M4** v1.0 modules | P08, P09, P10, P11, P12 | Each module's DoD (§7); journeys J1–J3 pass on dev; isolation suite still green after every module | Journey demos per module; access-matrix fixture grows with each |
| **M5** Hardening | P13 + activities | k6 targets met (§12); security pass clean; UAT exit criteria met; observability drill ≤ 2 min | Perf baseline recorded in `docs/testing/PERF_BASELINE.md` |
| **M6** Go-live | P18 | Staging+prod on Fly.io SG; restore + rollback rehearsed; runbook exists; go-live checklist signed | Isolation canary green **on the production database** |
| **M7** v1.x | P14, P15, P16, P17 | Facilities/community/visitors/notification-centre live; journey J4 passes | Each lands as a normal module release through CI/CD |

Calendar (both developers ≈ 12 h/week combined, 30 % buffer included): M0–M2 ≈ 5–6 weeks · M3 ≈ 2 · M4 ≈ 8–10 · M5–M6 ≈ 3–4 → **v1.0 live ≈ 4.5–5.5 months from M1 start**; M7 adds ~6–8 weeks. (The legacy "3–4 months" claim is superseded — it ignored hardening and go-live.)

## 6. Epics

| Epic | Contains | Delivers | Status |
|---|---|---|---|
| **E1 Foundation** | P00–P03 | verified env · governed repo · runnable skeleton · migrated schema | P00, P01 done |
| **E2 Security core** | P04–P05 | entities/repos · tenancy+auth+RBAC · isolation proven (G-RLS) | not started |
| **E3 Delivery rails** | P06–P07 | CI/CD · frontend shell with real auth | not started |
| **E4 v1.0 modules** | P08–P12 | property · people · finance · complaints · maintenance | not started |
| **E5 Hardening** | P13 + M5 activities | dashboards · observability · perf/security/UAT passes | not started |
| **E6 Go-live** | P18 | staging · production · DR rehearsal · runbook | not started |
| **E7 v1.x modules** | P14–P17 | facilities · community · visitors · notification centre + jobs | not started |

## 7. Modules (all 19 — objectives, scope, dependencies, acceptance criteria, DoD)

Every module has a full work order at `docs/blueprint/08_ai_packets/PACKET_NN_*.md` — that file is the executable spec (files to create, architecture deltas, test lists). This section externalises the plan-level content for each. The **module pattern** shared by P08–P12/P14–P17 (backend slice → contract freeze → frontend slice; standard test set; standard DoD) is defined in `08_ai_packets/README.md §3` and applies wherever "pattern DoD" appears below.

**P00 — Environment verification** *(size S; deps none)* — Verify/install Java 17+, Maven 3.9+, Node 18+, Docker, git, gh; evidence to `docs/audits/PHASE0_VERIFICATION.md`. **DoD**: all seven commands succeed with minimum versions, outputs captured. **STATUS: DONE** — Java 21 Temurin, Maven 3.9.16 (manual install at `C:\Users\asbou\tools\apache-maven-3.9.16`; winget has no Apache.Maven), Node 24, git 2.54, gh authenticated as FaisalHanafi98; Docker Desktop 4.78 installed but daemon unresponsive — deferred, must be resolved before P02.

**P01 — Repo bootstrap & governance** *(S; deps P00; gate G-NAME)* — git init on `main`; `.gitignore`/`.gitattributes`/`.env.example`/`README`/`CLAUDE.md`/`AGENTS.md`/`../../standards/commit-template.txt`; `infra/docker-compose.yml` (postgres:16 + healthcheck + pgadmin profile) + `infra/db-init/01_roles.sh` (two-role bootstrap); ADR-0001 naming, ADR-0002 monolith; docs tree. **DoD**: ignore rules proven, roles verified NOBYPASSRLS-correct via compose, first user-approved commit, no remote. **STATUS: DONE** (commit `467d574`) **except** compose verification (Docker) and physical folder rename (session lock) — both recorded, close before P02.

**P02 — Backend skeleton** *(M; deps P01)* — Maven project `backend/`, package `my.baiti`, class `BaitiApplication`; deps: web, data-jpa, security, validation, flyway(+postgres plugin), actuator, postgres driver, lombok, springdoc, testcontainers, spring-security-test, archunit, micrometer-prometheus; plugins: surefire/failsafe split, Spotless(google-java-format), JaCoCo, OWASP dependency-check (CI profile); profiles dev/test/prod with **dual datasources** (Hikari←`DB_APP_*`, Flyway←`DB_MIGRATOR_*`), `ddl-auto: validate` everywhere, prod has no secret defaults; Maven wrapper committed. **Acceptance/DoD**: `./mvnw verify` green incl. `HealthIT` (singleton PG16 Testcontainer, health=UP); boot log proves pool user `baiti_app`; Spotless passes; evidence to `docs/audits/PHASE1_BACKEND_BOOTSTRAP_EVIDENCE.md`. Temporary allowance: `/actuator/health` anonymous until P05.

**P03 — Database migrations V1–V28** *(L; deps P02)* — Transcribe `04_DATABASE_DESIGN.md §4/§6` exactly: V1 citext + default privileges for `baiti_app`; V2 tenants; V3 super_admins; V4–V7 permissions/roles/roles_permissions/users; V8 refresh_tokens (**before RLS — the legacy plan had this after, a defect**); V9–V10 blocks/units; V11–V12 residents/family_members; V13–V15 payment_methods/bills/payments; V16–V18 complaint_categories/complaints/complaint_updates; V19 maintenance_requests; V20–V21 facilities/facility_bookings; V22–V23 announcements/events; V24 visitor_pre_registrations; V25 visitors; V26–V27 notifications/activity_logs; V28 enable_rls (ENABLE+FORCE+policy ×24, tenants self-row policy, super_admins no-policy, REVOKE UPDATE/DELETE on payments+activity_logs). No seed migrations exist by design (dev seeding is P05e code). **Acceptance/DoD**: `MigrationIT` green — clean apply on empty PG16 (roles pre-created in test init); 26 relations; `rowsecurity` and `forcerowsecurity` true ×24; policy present ×24; grant revocations verified; RLS raw-JDBC smoke (context A sees only A; unset sees zero; cross-tenant insert rejected); grep proves zero PDF-typo spellings; commits grouped per domain.

**P04 — JPA entities & repositories** *(L; deps P03)* — `TenantAwareBaseEntity` (`@MappedSuperclass`: UUID id, `@TenantId` tenantId, auditing Instants, createdBy/updatedBy UUIDs); all 26 relations mapped package-by-feature (`Tenant`/`SuperAdmin` do NOT extend the base); LAZY everywhere; STRING enums matching CHECK lists; repositories per aggregate root, package-private where possible; ArchUnit rules armed (entity inheritance, controller↛repository, cross-package via interfaces, JWT imports only in `security`, Instant-only temporals). **Acceptance/DoD**: `ddl-auto: validate` passes (mapping = schema); per-aggregate repository smoke tests (round-trip, unique violations, enum round-trip, auditing timestamps); ArchUnit green; `./mvnw verify` green with evidence.

**P05 — Security & tenancy core** *(XL — five mandatory sequential slices; deps P04; exit = gate G-RLS)*
- **5a Tenant context & fail-closed datasource**: `TenantContext` ThreadLocal + `TenantContextFilter` (clear in finally); `TenantResolver` profile pair (header `X-Tenant-Slug` dev / subdomain prod); `TenantAwareDataSource` set/reset; `@TenantId` resolver wired. Tests: fail-closed reads+writes, connection-bleed, owner-bypass canary (`current_user='baiti_app'`, `rolbypassrls=false`).
- **5b JWT auth**: `/api/auth/login|refresh|logout|me`; access JWT 15 min HS256 (claims userId, tenantId, roles, permissions, jti; secret env-only ≥256-bit); refresh = opaque 256-bit random, SHA-256-hashed in `refresh_tokens`, 7-day rotating, **family revocation on reuse**; web refresh via httpOnly Secure SameSite=Strict cookie scoped to the refresh path, body fallback for future mobile; bucket4j rate limiting per-IP and per-(tenant,email); generic 401s (wrong password / unknown user / unknown slug / suspended tenant all identical). Tests: full auth suite + JWT abuse set (expired, bad signature, alg:none, tampered claims, replayed rotated token).
- **5c RBAC**: `PermissionCatalog` enum = machine copy of the access matrix (`02_SYSTEM_ANALYSIS.md §8` — the complete role×permission grid); default role grants (Admin/Manager/Resident/Guard); `@PreAuthorize("hasAuthority(...)")` wiring; own-scope guard for `*_OWN` permissions; startup `PermissionSyncService` (idempotent per-tenant upsert when releases add permissions). Tests: parametrised authz-matrix harness + endpoint-enumeration assertion (unclassified endpoint fails the build).
- **5d Super-admin plane & onboarding**: separate `super_admins` principal + `/api/admin/**` filter chain + separate login; `TenantOnboardingService` — single transaction: tenant row, role/permission copies from catalog, first Admin user (`must_change_password=true`), audit; idempotent by slug (409, zero writes); runs on the privileged (migrator) datasource — the single annotated exception (`@UsesPrivilegedDataSource`); ArchUnit: `tenancy.admin` imports no domain repositories. Tests: rollback-on-failure, duplicate slug, tenant-admin cannot reach `/api/admin/**`.
- **5e Dev seed & the isolation suite**: `DevDataInitializer` (@Profile dev, idempotent, calls real onboarding, TWO fictional tenants, synthetic PDPA-safe data); `TenantIsolationIT` implementing **I-1…I-9 verbatim** from `06_TESTING_STRATEGY.md §5` (listing view scoped; foreign UUID ⇒ 404; foreign-FK write rejected; claim/slug mismatch ⇒ 401; no-context raw read ⇒ 0 rows; no-context raw insert rejected; app-role/BYPASSRLS canary; async listener tenant propagation; onboarding rollback).
**Acceptance/DoD**: all five slices green in one `./mvnw verify`; G-RLS evidence filed to `docs/ai-context/06_TESTING_EVIDENCE/` + `docs/security/RLS_TEST_STRATEGY.md` written; curl transcript of login→me→refresh→logout on dev profile; commits per slice. **G-RLS: no packet beyond P05 may start without this evidence.**

**P06 — CI/CD foundation** *(M; deps P05; remote steps gated by G-PUSH)* — `ci-backend.yml` (JDK17+m2 cache → `./mvnw verify` with Testcontainers → JaCoCo 70 % changed-lines → OWASP check fail-on-high → OpenAPI artifact upload), `ci-frontend.yml` (authored now, guarded until frontend exists: ci → lint → typecheck → test → build → audit), gitleaks step in both, Dependabot weekly (maven/npm/actions), `docs/deployment/BRANCH_PROTECTION.md` (main+dev: PR-only, 1 approval, required checks, no force-push) and `CD_PLAN.md` stub (dev auto → staging/prod manual per `03_ARCHITECTURE.md §12`). **Acceptance/DoD**: YAML lint-clean and committed; the day the remote exists (explicit user instruction required): test PR green with checks required, protection applied, evidence filed.

**P07 — Frontend shell** *(L; deps P05; gate G-ANEP on entry — CLEARED 2026-07-08, see `meeting/05_OUTCOME.md`)* — Vite React-TS scaffold; Tailwind, ESLint(+`no-literal-strings` on JSX)+Prettier, Vitest+RTL+MSW, react-i18next (en bundle, zero hard-coded copy); axios client (`withCredentials`, dev `X-Tenant-Slug` header) with request interceptor (memory access token) and response interceptor (single-flight silent refresh on 401 → retry once → logout); **auth store NOT persisted** (memory-only access token; refresh lives in the httpOnly cookie); router + `ProtectedRoute` + `<Can permission>` helper; `AppShell` layout with permission-filtered nav; Login, Dashboard placeholder, ForcedPasswordChange (must_change_password routing); `generate:api` script (openapi-typescript → `types.gen.ts`). **Acceptance/DoD**: lint/typecheck/test/build green; browser evidence of the six Phase-5 flows in `docs/ai-context/06_TESTING_EVIDENCE/browser_verification.md` (login happy/wrong-password/wrong-tenant, unauthenticated redirect, expired-token refresh, cross-tenant 404); types generated not hand-written.

**P08 — Property module** *(M; deps P05 backend / P07 frontend)* — Blocks CRUD, units CRUD (unique per tenant+block, status OCCUPIED/VACANT), delete-restriction (409 when block has units / unit has residents), Guard read = slim projection (unit numbers only); FE pages per journey J1 steps 2–3. **Acceptance/DoD**: pattern DoD + cross-tenant probe for the new resources + matrix rows (BLOCK_MANAGE, UNIT_MANAGE, UNIT_READ_ALL) + J1 property-portion browser evidence.

**P09 — People module** *(L; deps P08)* — User admin (create with one-time temp password + forced change, deactivate ⇒ refresh-family revoked, assign role), tenant role editing (`is_system` roles undeletable ⇒ 409), residents CRUD (optional user link; one-active-residency partial unique ⇒ 409), move-out (status change retains history, portal access revoked, occupancy recomputed), family members under own-scope (FAMILY_MANAGE_OWN), automatic unit occupancy hook both directions. **Acceptance/DoD**: pattern DoD + temp-password flow + deactivation token proof + occupancy transitions + same-tenant own-scope proof + full journey J1 in browser (admin builds property+staff+resident; resident logs in and sees their unit).

**P10 — Finance module** *(L; deps P09)* — Payment methods CRUD; bills issue/cancel/list (unique tenant+unit+month+type ⇒ 409 duplicate; cancel needs reason; paid uncancellable); payments record (**`SELECT … FOR UPDATE` on the bill; validate payable + amount ≤ outstanding; insert; recompute status — one transaction**); payments append-only (no update/delete endpoints; DB grants already revoked); `StorageService` + local-FS impl (first consumer): multipart ≤ 5 MB, jpg/png/pdf by magic bytes, generated keys, attachment-disposition downloads, own-scope on proofs; BigDecimal everywhere, JSON amounts as strings; events → notifications (new bill → unit residents; payment → payer) + audit; resident MyBills view. **Acceptance/DoD**: pattern DoD + `PaymentConcurrencyIT` (two parallel payments on a nearly-paid bill: exactly one succeeds, never negative balance) + partial→exact→PAID progression + upload rejection matrix + journey J2 in browser.

**P11 — Complaints module** *(L; deps P09)* — Categories CRUD; submission (resident auto-derived unit/residency; staff on-behalf); state machine OPEN→IN_PROGRESS→RESOLVED→CLOSED (+OPEN→REJECTED, resident reopen RESOLVED→IN_PROGRESS, resident close of own RESOLVED) implemented as a pure guard function `(current, target, actorRole, isOwner)` unit-tested over the whole matrix; every transition writes a `complaint_updates` row in-transaction (message mandatory on REJECTED/RESOLVED); notifications (OPEN → Managers; other transitions → the resident) via the P05 event pattern (tenant travels in the event payload); staff queue with filters, resident own-list, detail with full trail. **Acceptance/DoD**: pattern DoD + exhaustive transition-matrix tests + trail completeness (N transitions ⇒ N rows) + fan-out counts + own-scope 404 + journey J3 in browser. This module's guard pattern is the template for P12/P14.

**P12 — Maintenance module** *(M; deps P09; copy P11's pattern)* — Requests (resident own unit or staff on-behalf), priority LOW/MEDIUM/HIGH/URGENT, states PENDING→APPROVED→IN_PROGRESS→COMPLETED (+PENDING→REJECTED, message mandatory); queue filter status/priority/block, sort priority desc then age; notifications to requester on transitions, Managers on creation. **Acceptance/DoD**: pattern DoD + transition matrix + queue filter/sort correctness + own-scope + browser round-trip evidence.

**P13 — Dashboards & observability** *(M; deps P10, P11, P12)* — One `GET /api/dashboard`, role-shaped payload (Admin/Manager: open complaints, pending maintenance, unpaid/overdue bills, occupancy %; Resident: own balance + open items; Guard: placeholder until P16); custom metrics `baiti_login_failures_total`, `baiti_listener_failures_total`, `baiti_rls_missing_context_total`; `X-Request-Id` end-to-end; k6 scripts (load 50 VU/10 min: p95 <200 ms reads <400 ms writes, 0 errors; stress ramp 200 VU: find the knee; soak 20 VU/2 h: no pool exhaustion or memory creep; N+1 audit via Hibernate statistics) with baseline committed to `docs/testing/PERF_BASELINE.md`; trace drill (complaint → requestId → full trace ≤ 2 min) documented in `docs/deployment/OBSERVABILITY_RUNBOOK.md`. **Acceptance/DoD**: role payloads match fixtures; matrix rows; k6 targets met; drill timed and evidenced.

**P18 — Deployment & go-live** *(L; deps P13 + M5 exit + D3 decided ✅ Fly.io SG + G-PUSH long resolved)* — `Dockerfile.backend` (multi-stage, JRE-17 slim, non-root), `Dockerfile.frontend` (nginx static: SPA fallback, gzip, security headers), CD activation (dev auto → staging/prod manual approval), prod DB bootstrap mirrors the two-role model (**verify the I-7 canary on the production database — managed-Postgres role semantics are where this breaks silently**), platform secret store + scripted `.env.example` parity check, prod profile flips to `SubdomainTenantResolver` (wildcard DNS+TLS), nightly `pg_dump` to off-site storage 30-day retention, `restore_drill.sh`, runbook (start/stop/scale, logs, trace drill, JWT rotation = global logout, restore, tenant-onboarding SOP, incident ladder), go-live checklist. **Acceptance/DoD**: staging smoke = scripted J1–J3 with two fresh tenants; restore rehearsal timed (RTO ≤ 4 h proof); rollback rehearsal (deploy N-1, verify, redeploy N); prod seed-free; first real tenant onboarded via runbook; backups observed two consecutive nights; checklist signed line-by-line.

**P14 — Facilities module** *(L; E7, after P18; technical dep P09)* — Facilities CRUD (status AVAILABLE/MAINTENANCE/CLOSED blocks new bookings); bookings PENDING→APPROVED/REJECTED (+CANCELLED by booker before slot start), approver recorded; **double-booking settled by the partial unique index** (tenant, facility, date, slot) WHERE status IN (PENDING, APPROVED) — service catches the violation ⇒ 409 SLOT_TAKEN, never pre-check-only; decision notifications to booker. **Acceptance/DoD**: pattern DoD + `BookingRaceIT` (parallel same-slot ⇒ exactly one) + state matrix + own-scope + status blocking + browser round-trip.

**P15 — Community module** *(M; E7; technical deps P09 + P10's StorageService)* — Announcements (title/content/attachment/audience ALL|OWNERS|TENANTS, **audience enforced as a server-side query predicate from the caller's residency type**, staff see all); events CRUD (end ≥ start, DB CHECK + validation); resident feed (posted_at desc) + events past/upcoming split. **Acceptance/DoD**: pattern DoD + targeting proofs both directions + attachment rules + browser evidence of audience-correct visibility.

**P16 — Visitors module** *(L; E7; technical dep P09)* — Pre-registrations with server-generated 8-char unambiguous-alphabet approval codes (unique per tenant, shown once); gate verification: code valid ∧ PENDING ∧ visit_date = today ⇒ create visitor (entry_time now, linked `pre_registration_id`) + mark USED, one transaction; wrong/used/expired ⇒ generic 404-shaped failure (no code oracle); walk-ins direct against a host resident; check-out stamps exit_time; on-site list = entered-not-exited (partial index); nightly expiry PENDING→EXPIRED; Guard payloads are slim projections (name + unit — no phone/email: decision baseline, SRS §8.5). **Acceptance/DoD**: pattern DoD + single-use + date-window + on-site correctness + Guard field-level projection assertion + non-enumerability + journey J4 from both sides.

**P17 — Notification centre & scheduled jobs** *(M; E7; technical dep P10)* — Notification list / mark-read / read-all / unread-count (badge polls via TanStack Query); own-scope on reads/marks; `NotificationChannel` SPI with `LogOnlyEmailChannel` stub (proves the seam; delivers nothing); scheduled-job infrastructure (also hosts P16's expiry): **jobs iterate tenants explicitly, setting/clearing tenant context per tenant** — ThreadLocals do not exist in schedulers; `OverdueBillsJob` nightly (UNPAID past due ⇒ OVERDUE + notify unit residents, idempotent on re-run); arrears view `GET /api/bills/arrears`; shedlock noted only if replicas ever exist. **Acceptance/DoD**: pattern DoD + job idempotency + per-tenant job scoping proof + own-scope marks + badge correctness + clock-forced overdue transition in browser.

## 8. Module Dependencies (machine-checkable)

```
P00 ◀ P01 ◀ P02 ◀ P03 ◀ P04 ◀ P05
P05 ◀ P06        (CI without the isolation suite certifies nothing)
P05 ◀ P07        (FE auth needs real endpoints)   [+ gate G-ANEP: CLEARED]
P05 ◀ P08 ◀ P09 ◀ P10       (people screens need property; finance needs both)
P09 ◀ P11        P09 ◀ P12
P10,P11,P12 ◀ P13 ◀ P18 ◀ {P14, P15, P16, P17}
```
Inside every feature module: backend slice (tests green, contract frozen) before frontend slice. Two-person parallelism from M3: one runs packet-N backend while the other runs packet-(N-1) frontend.

## 9. Recommended Execution Order (from the current position)

0. Close P01 residue: start Docker Desktop (if hung: `wsl --status`; update 4.78→4.81; reboot) → `docker ps` → `docker compose -f infra/docker-compose.yml up -d` → role checks (`current_user`=baiti_app; `rolbypassrls`=f) → append evidence to `docs/audits/PHASE0_VERIFICATION.md`. Run the folder rename when no session locks it: `Rename-Item "C:\Users\asbou\Desktop\Work\Development\Anep's Project (Baiti)" -NewName "baiti"`.
1. P02 → 2. P03 → 3. P04 → 4. P05 (slices a–e strictly in order) → **G-RLS checkpoint** → 5. P06 → 6. P07 → 7. P08 → 8. P09 → 9. P10 → 10. P11 → 11. P12 → 12. P13 → **M5 hardening activities** (k6, security pass, UAT per §12–13) → 13. P18 → **v1.0 live** → 14. P14 → 15. P15 → 16. P16 → 17. P17. One packet per agent-session; never two in flight.

## 10–11. Acceptance Criteria & Validation Requirements (programme-wide)

Module-level acceptance criteria are in §7 per module (and in full detail in each packet file). Programme-wide validation rules, binding on every module:
- Every FR implemented gets Given/When/Then criteria written **before** code; the failing test is named after the criterion.
- **Evidence before claims** (verification-before-completion): no done-claim without captured command output/screenshot in the PR/session notes; milestone evidence additionally filed to `docs/ai-context/06_TESTING_EVIDENCE/`.
- Every new endpoint gets: authz-matrix rows for all four roles, an own-scope proof if `*_OWN`, and a cross-tenant 404 probe.
- Bug fixes reproduce with a failing test first; the test remains as regression armour.
- Flaky tests: quarantine ≤ 7 days with an issue; a quarantined isolation/authz test blocks release regardless.

## 12. Testing Strategy (full text: `docs/blueprint/06_TESTING_STRATEGY.md`)

Pyramid: backbone = **backend integration slice tests on real PostgreSQL via Testcontainers** (RLS/constraints/transactions do not exist on mocks or H2; singleton container pattern; whole `./mvnw verify` ≤ 5 min or it is a defect) · backend unit (state-machine guards, BigDecimal maths, validators) · frontend Vitest+RTL with MSW fixtures generated from OpenAPI examples (no snapshot-only tests) · ArchUnit (architecture as tests) · contract (OpenAPI breaking-change diff per PR) · migration test (schema+RLS+grants assertions) · Playwright E2E post-MVP, thin, critical journeys only. Special suites: **isolation I-1…I-9** (defined verbatim in 06 §5 — permanent release gate), **authz matrix** (parametrised over the full grid with endpoint-enumeration guard), **auth abuse set** (JWT tampering, rotation replay). System testing per milestone = journey scripts J1–J5 against a deployed build, evidence in the existing templates. UAT pre-v1.0: per role × module CRUD, every state machine to every terminal state, billing lifecycle with partials, cross-tenant spot checks; entry = I-suite green + current system-test evidence; exit = zero SEV-1/2 open, sign-off filed. Performance (M5): k6 load/stress/soak per P13 with recorded baseline; >20 % regression fails release. Security: OWASP dep-check + npm audit (high/critical fail CI), gitleaks every commit, manual OWASP Top-10 pass per milestone release, JWT abuse cases kept forever.

## 13. Quality Gates

**Decision gates**: G-NAME ✅ (rename approved; physical execution pending) · G-ANEP ✅ (`meeting/05_OUTCOME.md`) · G-PUSH — repo target decided (`FaisalHanafi98/baiti`, private) but **any repo creation/push requires a fresh explicit user instruction** · **G-RLS** — open; closes only with I-1…I-9 green + filed evidence; blocks P06+.
**CI gates (every PR, once CI exists)**: all tests green, zero unexplained skips · JaCoCo ≥ 70 % / Vitest ≥ 60 % changed lines · migration + isolation + authz suites · ArchUnit · OpenAPI diff · Spotless/ESLint · gitleaks · OWASP/npm audit high-fail.
**Release gates**: k6 baseline regression < 20 % · restore rehearsal (go-live) · go-live checklist signed.
**Process gates**: commit protocol (draft → Faisal approves → commit; message per shared workspace SOP — `../../standards/commit-template.txt`, truthful review status from the shared SOP, no AI Co-Authored-By trailers); session-end ai-context updates.

## 14. Engineering Decisions (decision · rationale · alternatives · constraints/assumptions · impact)

| # | Decision | Rationale | Alternatives rejected | Impact / reversal path |
|---|---|---|---|---|
| ED-1 | Stack: Spring Boot 3/Java 17+/PostgreSQL 16/React 18+TS+Vite | type safety over 26 relations; **RLS is the Postgres reason**; React Native path; hireability (full argument: `meeting/02_STACK_RATIONALE.md`) | Laravel (portfolio repetition), Node/Express (weaker relational ORM), Django (weaker multi-tenant story), Vue/Angular/Next (mobility, weight, no SSR need), MySQL (no RLS), MongoDB (relational data) | locked (CON-1); reversal = new programme |
| ED-2 | Modular monolith, monorepo (ADR-0002) | 2 part-time devs; transactional simplicity; contract lockstep | microservices, k8s, split repos | extraction seams kept via ArchUnit + interfaces |
| ED-3 | Shared-schema tenancy + 3-layer isolation (JWT → `@TenantId` → RLS) | cheapest model with DB-enforced guarantees | schema-per-tenant (migration fan-out, pool fragmentation at 50 tenants), app-layer-only filtering (one bug from a leak) | whale-tenant extraction path at the datasource seam |
| ED-4 | **Dual DB roles + FORCE RLS** | PostgreSQL RLS does not bind table owners — single-role designs silently void isolation (defect found in legacy plan) | single role (broken), BYPASSRLS app role (nonsense) | roles from infra bootstrap; I-7 canary forever; prod DB must be re-verified (P18) |
| ED-5 | Tenant GUC via datasource wrapper set/reset on borrow/return | `SET LOCAL` no-ops outside transactions (legacy design was a no-op); pool-safe; testable | SET LOCAL interceptor (broken), Hibernate multi-tenancy SPI connection provider (heavier, same effect) | connection-bleed test guards it |
| ED-6 | `current_setting(..., true)` + missing-context ⇒ NULL ⇒ fail closed | absence of context must never mean "see everything" | erroring policies (breaks global paths noisily) | `baiti_rls_missing_context_total` metric watches for silent bugs |
| ED-7 | JWT 15-min access + rotating opaque refresh, hashed, **family revocation on reuse** | caps stolen-token utility; replay detection | long-lived JWTs, non-rotating refresh, server sessions (kills statelessness/mobile) | env flag can disable rotation as break-glass (risk RR-8) |
| ED-8 | Browser tokens: access in memory only; refresh in httpOnly SameSite=Strict cookie; body fallback for mobile | localStorage token = one XSS from takeover; caps exposure at 15 min | zustand-persisted localStorage (simpler, rejected) | CORS with credentials required; documented in P07 |
| ED-9 | Separate `super_admins` table + separate filter chain | platform operators inside tenant `users` would need NULL-tenant exceptions in every policy — standing foot-gun | role-flag on users, shared table with nullable tenant | tenant compromise cannot reach cross-tenant surface |
| ED-10 | Role/permission **templates live in code** (`PermissionCatalog` enum), copied per tenant at onboarding, startup sync per release | catalog must match `@PreAuthorize` constants — in code, drift is a compile error; kills 3 global tables + their RLS exceptions | template tables (drift risk, RLS exceptions), global-only permissions (tenants couldn't customise) | releases adding permissions must ship the sync (P05c) |
| ED-11 | Enums = TEXT + CHECK, not native PG enums | value evolution = constraint swap in a new migration, not `ALTER TYPE`; trivial JPA mapping | native enums | none |
| ED-12 | Audit columns (`created_by`/`updated_by`) are plain UUIDs, NOT FKs; domain user references ARE FKs | audit stamps ≠ relational integrity; dissolves migration-order coupling; system rows have no user | FKs everywhere (ordering knots, delete coupling) | joins to users are best-effort for audit display |
| ED-13 | Money: `NUMERIC(12,2)` + `BigDecimal` + JSON strings; MYR-only with `currency CHAR(3) DEFAULT 'MYR'` | float money is a defect class; currency column makes multi-currency a data change | float/double (never), integer cents (workable, less readable in SQL) | D4 reversible without migration |
| ED-14 | EN-only with react-i18next scaffold from first screen; backend returns error codes, frontend owns wording | BM (D5) becomes a translation file, not a refactor | hard-coded strings (rework), full bilingual now (scope) | ESLint no-literal-strings enforces |
| ED-15 | No caches, no message broker at v1.0; in-process Spring events + @Async; **outbox-first rule** if delivery guarantees ever needed | correctness first; RLS makes cross-tenant cache keys dangerous; scale doesn't warrant a broker | Redis cache, RabbitMQ/Kafka | any addition requires an ADR + profiler trace |
| ED-16 | Dev seeding via `DevDataInitializer` calling the real onboarding service; **no SQL seed migrations** | a SQL twin of onboarding logic would drift; seeding exercises production code | V-numbered seed migrations (legacy plan) | two synthetic tenants always (isolation tests need ≥ 2) |
| ED-17 | Cross-tenant = 404, never 403 | 403 confirms existence — an oracle | 403 (leaks) | test suites assert 404 shape |
| ED-18 | Payments and activity_logs append-only, enforced at endpoints AND DB grants | financial/audit integrity; corrections = compensating entries | soft-editable rows, DB triggers for balance (logic split, untestable) | balance invariant via `FOR UPDATE` in service tx |
| ED-19 | Booking/residency races settled by partial unique indexes, not app checks | the DB is the only serialisation point that can't be raced | check-then-insert (racy) | service translates violations to 409 |
| ED-20 | Deployment: Fly.io Singapore (D3, user-approved 2026-07-08) | SG region = MY latency; Docker-native; ~US$5–10/mo | Railway (no SG), Render (no SG), VPS (own the ops burden) | executed at P18; matrix retained in 03 §12 |
| ED-21 | Commit messages per CREAMS SOP (user directive 2026-07-08) | one commit voice across Faisal's projects | plain conventional commits + AI Co-Authored-By trailer (explicitly rejected) | `../../standards/commit-template.txt` template; CLAUDE.md §commit |
| ED-22 | Naming BAiTI everywhere new (ADR-0001); legacy files keep names for traceability | rename landed before line 1 of code — zero rename debt | retrofit later (nightmare) | new MyComunity-named artifacts are review-rejections |

Product-decision baselines (decided-but-reversible, recorded in `docs/blueprint/00_REPOSITORY_INVENTORY.md §5` + `01_SRS.md §8`): single bill type + reserved `bill_type` column · Guards see name+unit only · uploads 5 MB jpg/png/pdf · `family_members.age` kept (DOB later) · single role per user (pivot escape path documented).

## 15. Rollback Strategy

| Stage | Rollback |
|---|---|
| Now → first push (local-only repo) | `git revert`/`git commit --amend`; nothing external exists — cheapest change window (why the security core sits here) |
| Schema, always | **forward-fix only** — new `Vn+1` migration, never edit applied ones; pre-deploy backup mandatory; expand-migrate-contract for live column changes; deploy checklist asks "does this migration break the previous app version?" |
| App releases (M6+) | previous image tag retained; rollback = redeploy previous tag; rehearsed before go-live |
| Feature misfire in prod | no flag framework at v1.0 (deliberate); rollback = previous tag; single env flag exception: refresh-rotation disable |
| Failed go-live | restore + rollback drills happen BEFORE DNS cutover, on staging and prod infra |

## 16. Deferred Work (with reasons, priority, dependencies, impact)

| # | Item | Reason deferred | Pri | Deps | Impact if never done |
|---|---|---|---|---|---|
| 0 | **Docker daemon verification + compose role checks** (P01 residue) | Docker Desktop 4.78 daemon unresponsive; user paused it 2026-07-08 | **Blocking for P02** | user machine | programme cannot proceed |
| 0b | **Folder rename to `baiti`** | live session held a file lock | High, cosmetic | no session holding the dir | path/name inconsistency in docs |
| 1 | Docker Desktop update 4.78→4.81 | may fix item 0 | High | — | — |
| 2 | `git config commit.template .gitmessage` | local config, one-liner | Low | — | template unused |
| 3 | Password reset by email (FR-AUTH-07) | needs email channel | Med | P17 SPI | admins reset manually |
| 4 | Per-role session policy (shared Guard gate devices) | global TTL acceptable v1.0 | Low | P16 usage | slightly weaker gate-device hygiene |
| 5 | `family_members.age` → `date_of_birth` | PDF fidelity kept v1.0 | Low | v1.x migration | ages go stale |
| 6 | Facility slot table (vs labels) | labels sufficient v1.0 | Low | P14 data | limited slot tooling |
| 7 | Complaint photo attachments | StorageService lands P10 | Med | P10, P11 | text-only complaints |
| 8 | Blue/green deploys | single-node stop-start accepted (99.5 % SLO) | Low | post-v1.0 | brief deploy downtime |
| 9 | activity_logs partitioning + retention job | trigger ≈ 5 M rows | Low | volume | table growth |
| 10 | Payment gateway (FPX/Billplz/toyyibPay) | manual recording is v1.0 scope | Med | post-v1.0 | staff key in payments |
| 11 | WAL/PITR backups | nightly dumps meet RPO 24 h | Med | post-v1.0 | RPO stays 24 h |

## 17. Future Roadmap (post-M7, direction only — not commitments)

React Native mobile app (auth/api/hooks/types port as-is; refresh-in-body path already built) · payment gateway epic · email/SMS channels via the P17 SPI + outbox · Bahasa Malaysia bundle · tenant plan tiers (`tenants.plan` column + per-tenant permission templates already support it) · reporting/exports · accessibility audit automation (axe in Playwright) · read replicas → partitioning → whale-tenant DB extraction (in that order, each with an ADR).

## 18. Known Risks (consolidated register — supersedes all earlier lists)

| ID | Risk | L×I | Mitigation |
|---|---|---|---|
| RR-1 | Cross-tenant data leak | L×CRIT | 3 layers; I-suite as permanent gate; 404 rule |
| RR-2 | RLS silently not binding (owner/BYPASSRLS misconfig) | M×CRIT | dual roles + FORCE + I-7 canary every build **and on prod DB at P18** |
| RR-3 | Tenant context bleed across pooled connections | M×CRIT | reset-on-return; bleed test; fail-closed proofs |
| RR-4 | Tenant lost in async/scheduled work | M×H | tenantId in event payloads; per-tenant job loops; I-8 |
| RR-5 | Anep expectations diverge later | M→L×H | outcome recorded (05_OUTCOME); reopen protocol noted there |
| RR-6 | Part-time capacity / scope creep | H×M | MoSCoW priorities; packet sizing; v1.x gated behind go-live |
| RR-7 | Slow Testcontainers on Windows kills TDD | M×M | singleton container; 5-min suite budget is a defect threshold |
| RR-8 | Refresh-rotation races lock users out | L×H | family model; parallel-tab tests; break-glass env flag |
| RR-9 | Legacy PDF/plan defects re-enter via careless generation | M×M | deviation register (04 §9) normative; grep checks in P03 DoD |
| RR-10 | Editing applied migrations | M×M | immutability rule; Flyway checksum fails CI |
| RR-11 | PDPA: real personal data committed | L×H | synthetic-only; gitleaks; log-redaction reviews |
| RR-12 | Docker/toolchain instability on the dev machine | M(observed)×M | evidence-first P00 protocol; §16 item 0 |
| RR-13 | Two-person bus factor / session amnesia | M×M | blueprint + ai-context protocol + this plan + CURRENT_MODULE_STATE.md |
| RR-14 | JWT secret leak | L×CRIT | env-only; scanner; rotation runbook (cost: global logout) |

## 19. Success Criteria

**v1.0 is successful when**: all M0–M6 exit criteria evidenced; journeys J1–J3 pass in production with a real tenant; the isolation suite is green on the production database; NFR budgets hold under the k6 baseline; zero SEV-1/2 open; backups verified restorable; both collaborators can operate the runbook. **The programme is successful when** additionally M7 lands (J4 passes) and the codebase remains at its quality bars (coverage, ArchUnit, contract diff) without exception creep.

## 20. Definition of Done — per phase

- **A packet/module is done** when: its DoD checklist (§7 / packet file) is fully evidenced · all programme-wide validation rules (§10–11) met · isolation suite still green · docs updated (`docs/ai-context/01_CURRENT_STATUS.md`, session history, `CURRENT_MODULE_STATE.md`) · commits user-approved in SOP format · nothing outside the packet's scope was touched.
- **A milestone is done** when: every contained packet is done · the milestone exit criteria (§5) are evidenced in `docs/ai-context/06_TESTING_EVIDENCE/` · its integration checkpoint demonstrated · gates crossed with evidence filed.
- **A release (M6+) is done** when: CI gates + release gates (§13) pass · rollback path rehearsed for that release · runbook updated · go-live/release checklist signed line-by-line with evidence links.

---

## Self-verification (final checklist)

✓ Every epic documented (E1–E7, §6) · ✓ every module documented (all 19 packets, §7 — none merged or omitted) · ✓ every dependency (§8) · ✓ execution order incl. current-position step 0 (§9) · ✓ acceptance criteria per module (§7) + programme-wide validation (§10–11) · ✓ integration checkpoints (§5) · ✓ testing strategy (§12) · ✓ quality gates (§13) · ✓ engineering decisions with rationale/alternatives/impact (ED-1…ED-22 + product baselines, §14) · ✓ rollback (§15) · ✓ deferred work (§16) · ✓ future roadmap (§17) · ✓ risks (§18) · ✓ success criteria (§19) · ✓ DoD per phase (§20). Conversation-only knowledge check: environment specifics, Docker deferral, rename lock, commit-SOP directive, decision approvals, and all discovered legacy-plan defects are externalised here and in the committed blueprint/handover files. Nothing required to continue exists outside the repository.

~~~~


## SOURCE: projects/baiti/docs/plans/FRONTEND_FOUNDATION_v1.md

SHA256 of original: 7cae8b5064fed17a3a5e579045fd3b800d689f7359faab7eb07609a68f56f731

~~~~text
# BAiTI — Frontend Foundation Strategy (v1, DRAFT)

> **Status**: DRAFT — plans only, builds nothing. Produced 2026-07-25.
> **Authority**: sits in the planning tier (`docs/plans/`). It extends, and never
> contradicts, the blueprint (`docs/blueprint/03_ARCHITECTURE.md §5/§7.4`,
> `05_QUALITY_ATTRIBUTES.md §7–8`, `08_ai_packets/PACKET_07`). Where this document
> and the blueprint disagree, the blueprint wins until this is ratified.
> **Ownership**: Anep is frontend lead per `meeting/05_OUTCOME.md` #4 — confirmed
> by Faisal, with the recorded caveat that Anep's own ratification is still the
> reopening trigger. **Nothing in this document is buildable before (a) Anep
> ratifies ownership/scope and (b) gate G-RLS is green.** P07 is the first
> frontend packet and it additionally depends on P05.
> **Sign-off register**: §14 lists every decision this document makes that needs
> Anep's (and in two cases Faisal's) explicit yes.

---

## 1. Executive summary

BAiTI ships one React SPA with **three role-shaped surfaces inside a single
deployment**: a mobile-first **resident app**, a desktop-first **management
console**, and a kiosk-like **gate view** for guards (v1.x, designed now). One
codebase, one auth flow, one generated API contract — surfaces differ in shell,
navigation, and information density, not in stack.

The foundation decisions, in one screen:

| Area | Decision (proposed) |
|---|---|
| IA | One SPA, three surfaces (`/home`, `/console`, `/gate`) + a separate super-admin area (`/admin`). Landing chosen by permission set, not role name. |
| URLs | Tenant lives in the subdomain (prod) / header (dev) — **never in the path**. Cross-tenant deep links resolve to a neutral 404 page. |
| Theming | Two-layer tokens: fixed BAiTI semantic system + a per-tenant override set (name, logo, one accent colour) applied as CSS custom properties at boot. |
| State | Server state in TanStack Query only; auth/UI state in Zustand only; form state in RHF+Zod only. Raw `useEffect` fetching is a review rejection (blueprint 03 §5). |
| Money | Rendered exclusively through one `formatMoney(amount: string)` utility over `Intl.NumberFormat`. Amounts cross the API boundary as **strings** — this needs a backend Jackson decision (§14, D-F2). |
| RN portability | Hooks/stores/api/validation are DOM-free by lint rule; only `pages/` and `components/` may touch the DOM. Tokens live in a TS module, not only in Tailwind config. |
| Language | EN ships; BM is a translation file, not a refactor. Layout rules assume BM strings run ~20–30 % longer from day one. |
| Accessibility | WCAG 2.1 AA is the PR gate (blueprint 05 §7), not an audit afterthought. Guard view targets exceed it (≥56 px touch targets, sunlight contrast). |
| Identity | "Baiti = my home": warm-neutral base system, tenant accent carries the condo's identity, BAiTI stays recognisable underneath through type, spacing, and component shape. |

Build order is unchanged from the blueprint: P07 shell → P08–P12 module screens
in journey-J1 order → v1.x surfaces. This document adds the design system and
IA those packets will consume, so screens are assembled, not invented, packet
by packet.

---

## 2. Inputs, constraints, and what is still open

**Derived from**: SRS (personas §3, FRs §4, NFRs §5), system analysis (module
map §2, access matrix §8, journeys §5), database design (26 relations),
architecture §5/§7.4, quality plan §7–8, P07 packet, React refresher §11,
meeting outcome 05.

**Hard constraints honoured throughout**:

- No feature UI before G-RLS (isolation suite I-1…I-9 green).
- Cross-tenant responses are 404, never 403 — the UI must never imply another
  tenant's data exists (§12.1).
- Money is NUMERIC/BigDecimal end-to-end; no float ever touches an amount (§12.3).
- `types.gen.ts` is generated, never hand-edited (NFR-MNT-02).
- Stack is locked (CON-1): React 18 + TS + Vite + Tailwind, TanStack Query,
  Zustand, RHF+Zod, react-i18next, Headless UI.
- Two part-time developers (CON-3): every choice below favours one system over
  parallel bespoke ones.

**Still open (placeholders carried from the launch prompt)**:

| Unknown | Effect until resolved |
|---|---|
| Anep's ratification of ownership + this strategy | P07 stays gated (G-ANEP caveat, 05_OUTCOME) |
| Pilot condo profile (size, guard situation, committee tech comfort) | Guard-view hardware assumptions (§4.4) and onboarding copy stay provisional |
| Brand direction beyond the name | Default accent + type choice in §8 are proposals, cheap to swap while tokens are the only consumer |
| MVP cut | **Resolved**: SRS MoSCoW stands (05_OUTCOME #2) — v1.0 = auth/RBAC, property, residents, finance, complaints, maintenance |

---

## 3. Personas → jobs-to-be-done (read off the schema)

The 26 relations are the product scope; each persona's UI is the subset of
tables they touch, filtered by the access matrix (02_SYSTEM_ANALYSIS §8).

| Persona | Device reality | Jobs (tables behind them) | UI temperament |
|---|---|---|---|
| **Resident** | Phone, occasional, task-driven, wide comfort spectrum | See/settle bills (`bills`, `payments`), report and track issues (`complaints`, `complaint_updates`, `maintenance_requests`), book facilities (`facility_bookings`), pre-register visitors (`visitor_pre_registrations`), manage family (`family_members`), read announcements/events, notifications | Few choices per screen, big targets, plain words, finish-in-under-a-minute flows |
| **Manager** | Desktop, daily, queue-driven | Issue bills, record payments (`payment_methods`), work complaint/maintenance queues, approve bookings, check in visitors, post announcements/events, register residents | Dense lists, filters, keyboard-friendly, status-at-a-glance |
| **Admin** | Desktop, setup-then-weekly | Everything Manager has + blocks/units, users/roles/permissions, complaint categories, payment methods, activity log, tenant settings | Same console as Manager with more nav sections — not a separate app |
| **Guard** | Shared cheap device at the gate, glare, one hand, hurry | Verify approval code, check in walk-ins, stamp exits, on-site list (`visitors`, `visitor_pre_registrations`) | Kiosk: one action per screen, huge targets, numeric-first input, name+unit only (SRS baseline #5) |
| **Super Admin** | Desktop, rare | Onboard/suspend tenants, platform health (`tenants`, `super_admins`) | Utilitarian; deliberately *not* tenant-themed |

Two schema-driven UX notes:

1. `residents.user_id` is nullable — a resident record can exist before a
   portal account. The console must show "no account yet / invite" states, and
   the resident app must handle the first-login `must_change_password` path
   (already in P07 scope).
2. `complaints` and `maintenance_requests` are separate tables with separate
   state machines, but a resident does not care about our module boundaries.
   Proposal: **one "Report an issue" entry point** that branches into the two
   flows after a plain-language question ("Something broken in your home?" vs
   "A problem in the community?"). Records stay separate; only the entry is
   unified. (Sign-off D-A3.)

---

## 4. Information architecture

### 4.1 One app, three surfaces (+1 platform area)

**Decision**: a single SPA with route-group surfaces, not separate apps.

Why: one auth flow (memory token + silent refresh is fiddly enough to build
once), one generated types pipeline, one design system, one CI lane — and
CON-3 (two part-time developers) makes every duplicated shell a tax. Surfaces
are code-split at the route group, so residents never download console code
(NFR-PERF-02 / 250 KB budget still holds per route).

Why not role-gated pages inside one shared shell: the personas' densities are
irreconcilable — a bottom-tab phone shell and a sidebar data console pretend
badly to be each other. Surfaces share primitives, not layout.

```
/login                         shared: tenant-branded login
/change-password               forced path when must_change_password

/home/…                        RESIDENT surface (mobile-first, bottom nav)
/console/…                     MANAGEMENT surface (desktop-first, sidebar)
/gate/…                        GUARD surface (kiosk, v1.x)
/admin/…                       SUPER-ADMIN surface (separate principal,
                               separate login, no tenant theming)
```

### 4.2 Landing by permission, not by role name

Roles are tenant-editable (FR-RBAC-02), so routing must key off permission
claims in the JWT, with a documented precedence:

1. `VISITOR_CHECKIN` and no `RESIDENT_MANAGE`/`BILL_MANAGE` → `/gate`
2. any management permission (`*_MANAGE`, `*_READ_ALL`, `*_PROGRESS`, `BOOKING_APPROVE`) → `/console`
3. otherwise → `/home`

A user whose custom role spans surfaces lands on the highest-precedence one
and gets a surface switcher in the account menu. `<Can permission="…">` (P07)
gates every nav item and action; the API remains the enforcement point
(FR-RBAC-03).

### 4.3 Navigation model per surface

**Resident (`/home`)** — bottom tab bar, 4 tabs v1.0, max 5 ever:

| Tab | v1.0 | v1.x additions |
|---|---|---|
| Home | greeting, unit, amount due card, open issues, latest announcement teaser | booking + visitor shortcuts |
| Bills | bill list → detail → how-to-pay | — |
| Report | unified issue entry + my issues list | — |
| More | family, profile, logout | Bookings, Visitors, Announcements & events, Notifications centre |

**Management (`/console`)** — collapsible sidebar, grouped by domain, items
permission-filtered so Manager vs Admin is the same shell with fewer entries:

```
Dashboard
Property        Blocks · Units
Residents       Residents · Family
Finance         Bills · Payments · Payment methods · Arrears (v1.x)
Complaints      Queue · Categories (Admin)
Maintenance     Queue
Facilities*     Facilities · Bookings approval
Community*      Announcements · Events
Visitors*       On-site list · Pre-registrations
Administration  Users & roles (Admin) · Activity log (Admin) · Settings (Admin)
                                                      (* = v1.x)
```

**Guard (`/gate`)** — no navigation in the normal sense: a home screen with
three giant actions (Verify code · Walk-in · On-site list) and back. Nothing
else is reachable; the account menu is a small corner affordance.

**Super Admin (`/admin`)** — tenants table, create-tenant form (UC-T1), tenant
detail (status toggle), platform health. Deliberately plain BAiTI-branded UI.

### 4.4 Guard surface hardware assumptions (provisional — pilot profile open)

Cheap Android in a case at a guardhouse, possibly shared across shifts,
sunlight glare, gloves sometimes. Consequences: ≥56 px targets, dark-on-light
high-contrast mode, numeric keypad as the default input for approval codes,
zero hover-dependent affordances, and an explicit "end shift" action that
logs out. Session policy for a shared device (short idle logout? re-entry
PIN?) is **not designed here** — the blueprint flags it too (02 §9 risk
"Guard device shares a browser"); it is sign-off D-A6.

### 4.5 Tenancy in the URL — and the platform-admin "switching" story

The tenant is resolved from subdomain (prod) / `X-Tenant-Slug` (dev) before
auth (03 §6.4). Therefore **no route ever carries a tenant identifier**, and
resource ids are UUIDs (no sequential leak). A pasted foreign-tenant URL hits
the API, gets 404, and renders the neutral not-found screen — indistinguishable
from a typo, exactly as NFR-SEC-04 demands.

Super admins do **not** switch into tenants in v1.0. There is no impersonation
mechanism in the blueprint (separate principal, `/api/admin/**` may only touch
global tables), and inventing one is a security design task, not a UI garnish
— audit identity, RLS context, and consent all get hairy. The `/admin` surface
therefore shows tenant *metadata* only. Impersonation, if ever wanted for
support, is a future ADR (flagged in §14, D-F3).

---

## 5. The five adoption journeys — mobile-first wireflows

Conventions: `[ ]` button · `▸` navigation · `◈` status chip · screens are
phone-width for resident/guard flows, desktop for console flows. All copy
shown is `en.json` content, never literals (05 §8).

### J-A · Pay a bill (v1.0 — payments are *recorded*, not processed)

v1.0 has no gateway (ASM-4): the resident pays offline (bank transfer to the
JMB account, cash at the office) and the manager records it. The UI must make
this feel complete, not broken — the resident's job is "know what I owe, know
how to pay, know it was received".

```
Home tab                      Bills tab                    Bill detail
┌─────────────────┐          ┌─────────────────┐          ┌─────────────────────┐
│ Salam, Aisyah   │          │ Bills            │          │ Maintenance fee     │
│ B-3-12 · Vista  │          │ ◈ UNPAID         │          │ July 2026           │
│ Melati          │          │ ┌─────────────┐ │          │                     │
│ ┌─────────────┐ │          │ │Jul 2026     │ │          │   RM 250.00         │
│ │ You owe     │ │   ▸      │ │RM 250.00    │▸│    ▸     │   ◈ UNPAID          │
│ │ RM 250.00   │ │          │ │due 15 Aug   │ │          │   due 15 Aug 2026   │
│ │ [View bill] │ │          │ └─────────────┘ │          │                     │
│ └─────────────┘ │          │ ◈ PAID          │          │ [How to pay]        │
│ Open issues (1) │          │  Jun 2026 ✓     │          │ Payment history     │
└─────────────────┘          └─────────────────┘          │  (empty)            │
                                                          └─────────────────────┘
       ▸ How to pay (sheet)                 …resident pays offline…
┌─────────────────────┐
│ Pay by transfer     │      Console: Finance ▸ Bills ▸ B-3-12 Jul 2026
│ Maybank 5122…       │      [Record payment] → resident, amount (string,
│ Ref: B-3-12-JUL26   │      validated ≤ balance), method (FK dropdown),
│ [Copy details]      │      receipt no, proof upload (≤5 MB jpg/png/pdf)
│ Then: office records│              │
│ it & you'll get a   │              ▾  (notification fan-out, FR-NOT-01)
│ notification.       │      Resident: 🔔 "Payment received — RM 250.00"
└─────────────────────┘      Bill detail now: ◈ PAID · receipt row visible
```

Design notes: the amount-due card is the emotional centre of the resident
home; partial payments show "RM x of RM y received" (computed balance,
FR-FIN-03); "How to pay" content is tenant-configurable copy (settings), since
every JMB has different accounts. Success signal (J2, 02 §5): zero ambiguous
states — every bill is visibly UNPAID / partially received / PAID.

### J-B · File & track a complaint (v1.0)

```
Report tab                   New issue (step 1 of 2)      My issues
┌─────────────────┐          ┌─────────────────┐          ┌──────────────────┐
│ [ Report an     │          │ What's wrong?   │          │ ◈ IN PROGRESS    │
│   issue ]       │    ▸     │ (•) Community   │          │ Lift B lobby     │
│                 │          │     problem     │          │ noisy at night   │
│ My issues       │          │ ( ) In my home  │          │ updated 2h ago ▸ │
│ ◈ OPEN  Lift…   │          │ [Continue]      │          └──────────────────┘
└─────────────────┘          └─────────────────┘                   ▸ detail
                              step 2: category (tenant list),
                              title, description, unit auto-filled

Issue detail (the trail IS the product)
┌──────────────────────────┐
│ Lift B lobby noise       │     Console: Complaints queue
│ ◈ IN_PROGRESS            │     filter: status · category · block
│ ─────────────────────    │     row ▸ detail ▸ [Take] [Resolve] [Reject*]
│ ● You submitted · 12 Jul │     *message mandatory on reject
│ ● Office: "Technician    │
│   booked" · 13 Jul       │     Every transition = complaint_updates row
│ ● Resolved: "Bearings    │     + notification to the resident.
│   replaced" · 15 Jul     │
│ [Confirm & close]        │     Resident may reopen from RESOLVED
│ [Not fixed — reopen]     │     (02 §4.4 state machine, verbatim).
└──────────────────────────┘
```

### J-C · Book a facility (v1.x — designed now, shipped at P14)

```
More ▸ Bookings              Facility detail               Confirm
┌─────────────────┐          ┌─────────────────┐          ┌─────────────────┐
│ Facilities      │          │ BBQ Pit A       │          │ BBQ Pit A       │
│ ┌────┐ ┌────┐   │    ▸     │ capacity 20     │    ▸     │ Sat 2 Aug       │
│ │Hall│ │BBQ │   │          │ rules ▾         │          │ 18:00–22:00     │
│ └────┘ └────┘   │          │ Sat 2 Aug       │          │ Pending office  │
│ My bookings     │          │ [08–12] [14–18] │          │ approval        │
│ ◈ PENDING …     │          │ [18–22] ▓taken▓ │          │ [Request]       │
└─────────────────┘          └─────────────────┘          └─────────────────┘
```

Slots are labels (`time_slot TEXT`, v2 normalises); taken slots render
disabled, and a lost race (DB partial unique wins, FR-FAC-02) surfaces as a
friendly conflict toast — "that slot was just taken" — never an error page.
Approval/rejection notifies the booker (FR-NOT-01); cancellation allowed while
PENDING/APPROVED before slot start (02 §4.5).

### J-D · Pre-register a visitor + guard verification (v1.x, P16)

```
Resident: More ▸ Visitors                    Guard: /gate
┌─────────────────┐  ┌─────────────────┐     ┌───────────────────┐
│ [ Pre-register ]│  │ Ahmad Salleh    │     │  [ VERIFY CODE ]  │
│ Expected        │▸ │ Sat 2 Aug       │     │  [ WALK-IN     ]  │
│ ◈ PENDING       │  │ Code            │     │  [ ON-SITE (3) ]  │
│  Ahmad · 2 Aug  │  │  ┌───────────┐  │     └───────────────────┘
└─────────────────┘  │  │ 7 3 4 9 2 │  │              ▸ verify
 form: name, date    │  └───────────┘  │     ┌───────────────────┐
                     │ [Share code]    │     │ code: 7 3 4 9 2 ▂ │
                     └─────────────────┘     │ (numeric keypad)  │
                                             └───────────────────┘
Guard verify result                On-site list
┌───────────────────┐              ┌───────────────────┐
│ ✓ Ahmad Salleh    │              │ Ahmad S · B-3-12  │
│ Host: Aisyah      │              │ in 14:02  [OUT]   │
│ Unit B-3-12       │              │ Wong PL · A-1-01  │
│ (name + unit ONLY │              │ in 13:40  [OUT]   │
│  — SRS §8.5)      │              └───────────────────┘
│ [ CHECK IN ]      │   invalid/used/wrong-date code →
│ [ Cancel ]        │   "✗ Code not valid today" (no detail
└───────────────────┘    that would oracle pre-reg existence)
```

Walk-in flow: name, vehicle no, reason, host lookup (**name + unit only**,
never contact details — access-matrix baseline #5). Check-in against a code
marks the pre-registration USED (single-use, visit-date-only, FR-VIS-04).

### J-E · Committee publishes an announcement (v1.x, P15)

```
Console: Community ▸ Announcements ▸ [New]
┌────────────────────────────────────────┐    Resident Home
│ Title            [________________]    │    ┌─────────────────┐
│ Content          [rich-lite: p, ul,    │    │ 📣 Water supply │
│                   bold, links only]    │ ▸  │ interruption    │
│ Audience  (•) Everyone                 │    │ Sat 10am–2pm …  │
│           ( ) Owners  ( ) Tenants      │    │ [Read more]     │
│ Attachment [choose file] (≤5 MB)       │    └─────────────────┘
│ [Preview as resident]   [Publish]      │    + notification row
└────────────────────────────────────────┘
```

"Preview as resident" renders the announcement in the resident card component
— same component, guaranteeing WYSIWYG without a parallel renderer. Audience
targeting maps to `target_audience` and residents see only their type's
announcements (FR-COM-01).

---

## 6. Design-system foundation

### 6.1 Token architecture (two layers, theming-ready from day one)

**Layer 1 — primitives** (fixed, BAiTI-owned): the full palette scale, spacing
scale, radii, type ramp, shadows. Never referenced directly by components.

**Layer 2 — semantic tokens** (what components consume): `surface`,
`surface-raised`, `ink`, `ink-muted`, `line`, `accent`, `on-accent`,
`positive`, `warning`, `danger`, `info`, plus status-chip tokens per state
machine value. Implemented as CSS custom properties on `:root`, mapped into
Tailwind:

```ts
// tailwind.config — semantic colours only, alpha-capable
colors: {
  accent:  'rgb(var(--bt-accent) / <alpha-value>)',
  surface: 'rgb(var(--bt-surface) / <alpha-value>)',
  ink:     'rgb(var(--bt-ink) / <alpha-value>)',
  // …
}
```

Tokens are **defined in `src/theme/tokens.ts`** (a plain TS module) and
injected into CSS variables at boot — not hand-duplicated in `tailwind.config`
— so the identical token module can feed a future React Native StyleSheet
(§9.4). Tenant theming overrides only the Layer-2 accent set (§7).

### 6.2 Type scale & spacing

- Base 16 px; ramp 12 / 14 / 16 / 18 / 20 / 24 / 30 (Tailwind defaults —
  don't fight the framework). Resident surface body text is 16 px minimum;
  console tables may drop to 14 px; gate surface minimum 18 px.
- Spacing on the 4 px grid; touch targets ≥44×44 px everywhere (NFR-ACC-01),
  ≥56 px on `/gate`.
- One typeface family (system stack or a single variable font — §8), weights
  400/500/600/700. No second display face; tenant identity comes from colour
  and logo, not typography (keeps BAiTI recognisable and the bundle small).

### 6.3 Tailwind conventions

- Semantic tokens only in components; raw palette classes (`bg-emerald-500`)
  are a review rejection outside `theme/`.
- Class order enforced by `prettier-plugin-tailwindcss`; variants composed
  with `cva` (class-variance-authority) for `ui/` primitives, so variants are
  typed props, not string soup.
- No `@apply` except in the few global element resets; no arbitrary values
  (`w-[273px]`) without a comment naming the constraint.
- `rem`-based sizing; the only px literals are borders and the 44/56 px
  target minima.

### 6.4 Form patterns (this is a forms-and-lists product)

One `Field` wrapper owns the contract: label (always visible — no
placeholder-as-label), required marker, help text, error text linked via
`aria-describedby`, `role="alert"` on error appearance. RHF + Zod per P07;
Zod schemas live beside the feature and mirror Bean Validation.

Standards: single-column forms everywhere (two-column only on console for
short related pairs); sticky primary action on mobile; destructive actions
always behind `ConfirmDialog`; server 400 field errors mapped back onto RHF
fields via one shared `applyProblemDetails()` helper reading RFC 7807
`errors[]`; 409 state-machine conflicts get a human sentence per action, not
a generic toast.

### 6.5 Table/card responsive strategy

One `Collection` pattern, two renderers: `<DataTable>` (console, ≥`md`) and
`<CardList>` (resident surface and console-on-phone). Both consume the same
column/field descriptor and the same TanStack Query result, so a screen never
implements responsiveness twice. Tables get `th[scope]`, sortable headers with
`aria-sort`, sticky header, pagination (server-side, `Pageable` contract,
default 20 / max 100). CardList is the default on `/home` — residents never
see a data grid.

### 6.6 Empty / loading / error / fail-closed standards

Every list screen implements the four states explicitly — a screen missing
one is incomplete:

| State | Standard |
|---|---|
| Loading | Skeleton shapes (not spinners) matching the eventual layout; no layout shift |
| Empty (first-run) | Illustration-light empty state with the one next action ("No bills yet") — never a bare table header |
| Error | Friendly sentence + requestId (from `X-Request-Id` echo) + [Try again]; never a raw problem+json dump |
| Not found | One neutral 404 screen shared by "genuinely missing" and "foreign tenant" — indistinguishable by design (NFR-SEC-04) |

**Fail-closed caveat**: RLS with missing context returns 200-with-zero-rows,
not an error (FR-TEN-05). The frontend cannot detect that bug, and must not
try to — but the design rule "empty states name what *would* be here and how
it appears" keeps a fail-closed accident from reading as "you have no bills,
all settled". The backend's `baiti_rls_missing_context_total` metric is the
real alarm (05 §9); the UI's job is merely not to over-assert.

### 6.7 Status vocabulary

Every state-machine value gets a chip: colour + label + (console) tooltip with
the timestamp of entry into that state. **Never colour alone** (05 §7).
Colour mapping is fixed platform-wide (UNPAID amber, PAID green, OVERDUE red,
OPEN blue, IN_PROGRESS violet, RESOLVED teal, CLOSED grey, REJECTED red,
PENDING amber, APPROVED green, CANCELLED grey) so a manager's eye transfers
between modules.

---

## 7. Per-tenant theming architecture

**Scope v1.0 (deliberately narrow)**: tenant display name, logo, one accent
colour. Nothing else — no per-tenant fonts, layouts, or CSS. Rationale: "one
deployment, N condos" dies the day a tenant can inject arbitrary style; and a
committee without an ops team can pick a colour and upload a logo, nothing
more.

Mechanics:

1. A public, unauthenticated endpoint (needs backend addition — §14 D-F1):
   `GET /api/tenant-profile` resolved by slug/subdomain, returning
   `{name, logoUrl, accent}`. Public because the login page itself must be
   branded before any JWT exists. Response is cacheable (ETag).
2. At boot, before first paint of `/login`, the shell fetches the profile,
   derives an accent scale (hover/active/subtle variants via colour-mix in
   OKLCH), and writes the Layer-2 CSS variables. Cached in `localStorage`
   keyed by slug for instant subsequent paints (name/logo/accent are not
   sensitive data).
3. **Contrast is enforced, not trusted**: `on-accent` (text on accent) is
   computed (white/ink, whichever clears 4.5:1); if the chosen accent cannot
   clear 3:1 against `surface` for interactive elements, the UI silently
   deepens it to the nearest compliant shade. The onboarding form previews
   this ("we adjusted your colour for readability") rather than letting a
   tenant pick an unreadable app. WCAG AA is BAiTI's floor, not the tenant's
   choice.
4. Logo constraints at upload: SVG/PNG, ≤200 KB, rendered in a fixed-height
   slot (login card, app header, console sidebar head). Missing logo → tenant
   initial in an accent-tinted roundel, so an unbranded tenant still looks
   finished.
5. Super-admin surface (`/admin`) and the neutral 404 page never apply tenant
   theming.

Fallback chain: BAiTI default accent → cached tenant profile → fresh profile.
Theming failure is cosmetic only; it can never block login.

---

## 8. Identity direction — "Baiti" means *my home*

Register: **domestic trust, not corporate SaaS.** A resident should feel
"this is my condo's app"; a committee should feel "this is serious enough to
hold our money records". The tension resolves as: warmth in the resident
surface's voice and colour temperature, sobriety in the console's density and
precision — one system, two moods.

Proposed direction (brand placeholder is open — these are defaults to react
to, sign-off D-A5):

- **Base palette**: warm neutrals (off-white `#FAF9F7`-family surfaces, warm
  ink `#2B2926`-family text) instead of blue-grey SaaS chrome. The warmth is
  BAiTI's constant; the tenant accent sits on top of it.
- **Default accent** (used until a tenant themes, and in BAiTI's own
  marketing): a deep pandan/emerald green — domestic, Malaysian-garden
  familiar, financially trustworthy, and it clears AA on the warm base.
- **Shape**: 12 px radii on cards/sheets, 8 px on inputs/buttons — soft but
  not toy-like; generous whitespace on resident surfaces.
- **Voice** (`en.json` house style): second person, plain words, BM-ready.
  "You owe RM 250.00", "The office has received your payment." Console voice
  is more clipped ("Record payment", "3 pending approvals"). Greeting on the
  resident home may use Malaysian register ("Salam / Selamat datang") once BM
  copy review exists — flagged, not assumed.
- **What stays BAiTI under any tenant accent**: type ramp, spacing rhythm,
  chip vocabulary, card shape, the warm base, the footer mark ("Powered by
  BAiTI" on login only — never plastered inside the app; it's *their* home).

---

## 9. Technical foundation

### 9.1 Package-by-feature, mirroring the backend

Extends the P07/refresher §11 skeleton; features mirror `my.baiti.*` modules
so a PR touches one vertical slice in both halves:

```
src/
├── api/            client.ts · types.gen.ts (generated, forbidden to edit)
├── theme/          tokens.ts · applyTenantTheme.ts
├── i18n/           index.ts · en/ (namespaced json per feature)
├── stores/         auth.ts · ui.ts            (Zustand only)
├── lib/            money.ts · dates.ts · problemDetails.ts · queryClient.ts
├── components/ui/  Button · Field · DataTable · CardList · StatusChip ·
│                   Modal · Sheet · Toast · EmptyState · Skeleton · …
├── components/layout/  ResidentShell · ConsoleShell · GateShell · AdminShell
├── features/
│   ├── auth/         pages · hooks · schemas
│   ├── property/     …        (mirrors my.baiti.property)
│   ├── people/       residents, family, users, roles
│   ├── finance/      bills, payments, methods
│   ├── complaints/   maintenance/   facilities/   community/
│   ├── visitors/     notifications/
│   └── admin/        super-admin tenant management
└── router.tsx        route groups per surface, React.lazy per feature
```

Rule: `features/*` may import `components/ui`, `lib`, `api`, `stores` — never
another feature's internals; shared needs get promoted to `ui`/`lib`. This is
the frontend twin of the ArchUnit boundary rules; enforce with
`eslint-plugin-boundaries` so it fails lint, not review.

### 9.2 State boundaries (hard lines, lint-visible)

| State | Lives in | Never in |
|---|---|---|
| Server data (everything from the API) | TanStack Query, key convention `[feature, entity, params]`, 60 s default staleTime (05 §1) | Zustand, useState mirrors |
| Auth session (user, access token, permissions) | Zustand `auth` store, **not persisted** (03 §7.4) | localStorage, Query |
| UI chrome (sidebar collapsed, active sheet, toasts) | Zustand `ui` store | URL, unless shareable |
| Form drafts | RHF | Zustand |
| List filters/pagination | URL search params (shareable, back-button-correct) | component state |

Mutations invalidate by feature-key prefix; optimistic updates only where the
state machine makes rollback unambiguous (mark-notification-read, yes;
payment recording, never — money renders only what the server confirmed).

### 9.3 Generated contract discipline

`npm run generate:api` (openapi-typescript) is the only writer of
`types.gen.ts`; CI re-generates and fails on diff, so contract drift is loud
on both sides (NFR-MNT-02). Each feature wraps raw paths in a thin typed
`api.ts` (query fns + mutation fns) — components never import `types.gen.ts`
directly, keeping churn localised when the contract moves.

### 9.4 React-Native portability guardrails (rules, enforced now, cheap now)

React was chosen explicitly to keep the RN door open (03 §14). The port that
survives is: `api/`, `stores/`, `lib/`, feature `hooks/` + `schemas/`, and
`theme/tokens.ts`. The port that is rewritten is: `pages/`, `components/`,
navigation. Therefore:

1. **No DOM in the logic layer**: `window`, `document`, `navigator`,
   `localStorage` are ESLint-restricted (`no-restricted-globals`) outside
   `components/`, `pages/`, and two named adapters (`lib/storage.ts`,
   `theme/applyTenantTheme.ts`).
2. Hooks return data + callbacks, never JSX; a hook that renders is a review
   rejection.
3. Tokens are TS data (§6.1), so RN consumes the same module; Tailwind is a
   web-side projection of tokens, not their home.
4. Navigation goes through feature-level `routes.ts` constants + a `useNav()`
   wrapper — no string paths sprinkled in components — so React Router can be
   swapped for React Navigation behind one seam.
5. Auth already fits: the refresh endpoint accepts the token in the body for
   future mobile (03 §7.4); the auth store is storage-agnostic via the
   `lib/storage.ts` adapter.
6. Layout thinking is flex-first, no CSS Grid in *shared-pattern* components
   (`CardList`, chips, forms); Grid is allowed in console-only layouts, which
   will not port.

### 9.5 Testing strategy (frontend lane of 06_TESTING)

- **Vitest + RTL + MSW** (handlers derived from OpenAPI examples, per P07):
  every `ui/` primitive gets interaction + axe smoke tests; every feature gets
  hook tests against MSW and the P07 auth-flow suite (interceptor
  refresh-then-retry, logout on refresh failure, `<Can>` gating,
  forced-password-change routing).
- **Coverage gate**: ≥60 % changed-lines (NFR-MNT-01).
- **Playwright post-MVP** (per blueprint): journeys J1–J3 as E2E against the
  dev stack, wired with `@axe-core/playwright` for the WCAG scan (05 §7);
  guard/booking journeys join at v1.x.
- **The frontend never tests tenant isolation** — it cannot; that is the
  I-suite's job. Frontend tests assert the *presentation* rules: 404 renders
  neutral not-found, `<Can>` hides what the claims deny, money renders from
  strings.

### 9.6 Performance budgets (from the blueprint, enforced from the shell)

- ≤250 KB gz initial route (05 §1) — checked by `vite build` size report in
  CI from P07 onward, not retrofitted.
- FCP < 3 s / TTI < 5 s on 10 Mbps mid-range laptop — Lighthouse CI budget per
  PR post-scaffold.
- Mechanics already decided: route-group code-splitting (`React.lazy`),
  60 s staleTime default, pagination caps, no moment-style locale bundles
  (Intl only), Headless UI (no component-kit tonnage), one font family.

---

## 10. MVP component inventory (build order inside P07–P12)

**P07 shell**: ResidentShell (bottom nav) · ConsoleShell (sidebar) ·
AdminShell · Button · Field (+Input, Select, Textarea, PasswordInput) · Toast
· Modal/ConfirmDialog · Sheet (mobile) · StatusChip · Skeleton · EmptyState ·
ErrorState/NotFound · PageHeader · `<Can>` · ProtectedRoute · LanguageProvider
· ThemeBoot.

**P08 property**: DataTable + CardList (the Collection pair) · Pagination ·
SearchInput · block/unit forms · occupancy badge.

**P09 people**: ResidentForm (with account-link states) · FamilyList ·
UserForm + role select · InviteHint · Avatar/initials roundel.

**P10 finance**: MoneyText (string-in, `Intl.NumberFormat('ms-MY', {currency:'MYR'})`
out) · BillCard/BillRow · BalanceMeter (x of y received) · RecordPaymentForm ·
FileUpload (5 MB, jpg/png/pdf) · HowToPaySheet · ReceiptRow.

**P11–P12 complaints/maintenance**: IssueEntryBranch · CategorySelect ·
Timeline (the update trail) · TransitionButtons (state-machine-aware) ·
PrioritySelect · QueueFilters.

**v1.x additions**: SlotPicker · CodeDisplay/CodeKeypad · OnSiteList ·
AudiencePicker · AnnouncementCard (shared preview/render) · NotificationBell +
centre · EventList.

Everything in `ui/` ships with: keyboard path, focus-visible ring, axe smoke
test, BM-length tolerance (no fixed widths on text containers), and dark-mode
token compliance *deferred* — v1.0 is light-only (one more system to get right
later; tokens make it a variable swap, not a repaint — noted for the backlog).

---

## 11. Accessibility & bilingual standards (PR gate, restated as frontend law)

Accessibility (NFR-ACC-01, 05 §7 — the checklist is the PR gate):
4.5:1 text contrast (tokens pre-verified once — including every tenant-accent
derivation, §7.3) · every input labelled, errors via `aria-describedby` +
`role="alert"` · full keyboard path for J1–J5 · visible focus ring, `outline-none`
without replacement is banned · ≥44 px targets (≥56 px gate) · Headless UI for
menus/dialogs/tabs · `th/scope` on tables · status = colour + label, never
colour alone · axe wired into Playwright post-MVP, manual keyboard pass in UAT.

Bilingual readiness (NFR-I18N-01, D5):

- `react-i18next` from the first screen; `en` only shipped; ESLint
  `no-literal-strings` on JSX with a technical-token allowlist.
- **Layout constraint, day one**: BM runs ~20–30 % longer — no fixed-width
  buttons/labels, truncation only with tooltips, nav labels chosen to survive
  translation ("Bills" → "Bil", fine; avoid cramped tab bars).
- Backend sends RFC 7807 error *codes*; the frontend owns all human wording —
  BM is a bundle drop, not a refactor (05 §8).
- Dates/times: stored UTC, displayed `Asia/Kuala_Lumpur` via `Intl.DateTimeFormat`;
  `lib/dates.ts` is the only formatter. Currency exclusively through
  `MoneyText`/`formatMoney`.
- Namespaced bundles per feature (`en/finance.json`…) so BM can land
  module-by-module.

---

## 12. UI implications of the security model (the parts a designer must obey)

### 12.1 404-never-403, in pixels

- One neutral NotFound screen; foreign-tenant and genuinely-missing are
  pixel-identical. Copy: "We can't find that page." — never "no access",
  never a tenant name.
- No UI affordance ever enumerates across tenants: no global search, no id
  entry fields, no "recently viewed" that could hold a stale foreign link.
- 403 *does* exist within a tenant (permission denied). Its screen says "you
  don't have permission for this — ask your office admin", visually distinct
  from 404. Cross-tenant is the thing that must never read as "exists but
  forbidden".

### 12.2 Auth flow surface behaviour

Memory-only access token + silent refresh (03 §7.4) means every hard refresh
boots through a splash-skeleton → silent refresh → route. Budget that path:
the shell skeleton renders instantly, refresh is single-flight, and failure
lands on `/login` with the return path preserved. Login errors are generic by
design (FR-AUTH-05) — the form must not helpfully distinguish wrong-email
from wrong-password from suspended-tenant; one string covers all.

### 12.3 Money discipline at the boundary

`NUMERIC(12,2)` must arrive as a **JSON string** and stay a string: no
arithmetic in the frontend beyond what the server already computed (balances
come computed from the API), no `parseFloat`, no `<input type="number">` for
amounts (locale/precision hazards — use inputmode="decimal" text inputs with
Zod string-decimal validation). `formatMoney(amount: string)` is the single
renderer. **Open backend item (D-F2)**: Jackson serialises BigDecimal as a
JSON number by default — the contract must be configured to emit strings (or
the OpenAPI schema typed so `types.gen.ts` says `string`), otherwise every
generated type invites float handling. This needs deciding before P07 freezes
the first contract.

---

## 13. Phased roadmap (gated — nothing here starts on its own)

| Phase | Gate(s) in front | Content | Exit evidence |
|---|---|---|---|
| **F0 · Alignment** (now) | none — paper only | Anep reviews this doc; decisions §14 resolved; pilot profile + brand placeholders filled | Signed-off v2 of this doc; blueprint decision register updated |
| **F1 · Shell** = P07 | P05 done · **G-RLS green** · G-ANEP ratified | Scaffold, tokens/theme boot, auth flow, shells, login → dashboard, generated types, MSW rig, i18n, lint walls (§9.1/9.4) | P07 DoD: lint/typecheck/test/build green; login round-trip evidence; six-row browser table |
| **F2 · v1.0 modules** = P08–P12 | F1 · each packet's backend slice done first | Screens in J1 order: property → people → finance → complaints → maintenance; Collection pattern lands at P08; money components at P10 | Per packet: FE tests green, journey slice demo, I-suite still green |
| **F3 · Hardening** = P13/M5 | F2 | Dashboards, Lighthouse budgets formalised, axe/Playwright wired, UAT keyboard pass | M5 exit criteria (06 §7–8) |
| **F4 · v1.x surfaces** = P14–P17 | M6 go-live | Bookings, community, visitors + **gate surface**, notification centre | J4 passes on dev |
| **F5 · Beyond** | ADRs each | BM bundle, dark mode, RN app, impersonation-for-support (if ever), payment gateway UI | — |

Two-person parallelism per the roadmap (07 §3): after M3, Anep runs packet
*n* frontend while Faisal runs packet *n+1* backend — this document's job is
that Anep assembles from §6/§10 instead of designing under deadline.

---

## 14. Decisions requiring sign-off

**Anep (product/frontend):**

| # | Decision | Proposal on the table |
|---|---|---|
| D-A1 | Ownership + this strategy overall | Anep leads frontend; this doc as the foundation |
| D-A2 | One app, three surfaces + landing precedence (§4.1–4.2) | Yes as specified |
| D-A3 | Unified "Report an issue" entry over two flows (§3) | Yes |
| D-A4 | Resident bottom-nav composition (§4.3) | Home · Bills · Report · More |
| D-A5 | Identity direction: warm base + pandan-green default accent + voice (§8) | React/adjust — cheap to change while tokens are sole consumer |
| D-A6 | Guard shared-device session policy (§4.4) | Needs joint design with Faisal (backend session semantics) — v1.x deadline |
| D-A7 | Theming scope v1.0 = name+logo+accent only (§7) | Yes |

**Faisal (backend contract):**

| # | Decision | Why it's backend-side |
|---|---|---|
| D-F1 | Public `GET /api/tenant-profile` (name, logo, accent) resolved pre-auth (§7.1) | New unauthenticated endpoint + tenant settings columns — needs a blueprint/packet home (suggest P05 or P07 companion slice) and a look at FR-AUTH-05 (endpoint must not oracle tenant existence beyond what the branded login already implies — recommend: unknown slug returns the BAiTI default profile, 200) |
| D-F2 | BigDecimal serialisation as JSON string in the OpenAPI contract (§12.3) | Jackson config + schema typing; must precede the first frozen contract |
| D-F3 | Record "no impersonation in v1.0" as an ADR note (§4.5) | Closes the door consciously, not accidentally |

---

## 15. Ecosystem note (for Faisal)

BAiTI is not yet onboarded to ai-core — there is no `.ai/manifest.json` in
this repo. Recommend onboarding following the CREAMS preservation pattern so
frontend packets get the same rule/skill scaffolding the backend enjoys.
Until then, frontend implementation sessions should be given `ai pack` output
for **react-ui-patterns**, **ui-accessibility**, and
**frontend-design-aesthetics** alongside this document and the P07 packet.

---

*Assembled from blueprint documents 01–07, packet P07, `meeting/04–05`, and
the access-control matrix. No code was written; no packet was started.*

~~~~


## SOURCE: projects/baiti/infra/db-init/01_roles.sh

SHA256 of original: 11f3a1f3ed4d0e4f26acad599f970b5db56fdb87608d50bfad4a12e8d6880c79

~~~~text
#!/bin/bash
# BAiTI dev-DB role bootstrap — runs ONCE at first container start (postgres entrypoint).
# Creates the two-role model required for RLS to actually bind (blueprint 03_ARCHITECTURE §6.2):
#   baiti_migrator — schema owner, used by Flyway only
#   baiti_app      — runtime role, NOBYPASSRLS, subject to every RLS policy
# Prod bootstrap runs the same statements manually (docs/deployment/, P18).
# Note: a .sh (not .sql) because init SQL files cannot read environment variables.
set -e

psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" --dbname "$POSTGRES_DB" <<-EOSQL
    CREATE ROLE baiti_migrator LOGIN PASSWORD '${DB_MIGRATOR_PASSWORD}';
    CREATE ROLE baiti_app LOGIN PASSWORD '${DB_APP_PASSWORD}' NOBYPASSRLS;
    ALTER DATABASE ${POSTGRES_DB} OWNER TO baiti_migrator;
    ALTER SCHEMA public OWNER TO baiti_migrator;
    GRANT USAGE ON SCHEMA public TO baiti_app;
EOSQL

echo "BAiTI roles created: baiti_migrator (owner), baiti_app (NOBYPASSRLS)"

~~~~


## SOURCE: projects/baiti/infra/docker-compose.yml

SHA256 of original: f564925075308f2cf3c730f634fae4c9d5d10b59dade52789ab856207a3b351a

~~~~text
name: baiti

services:
  db:
    image: postgres:16
    container_name: baiti-db
    environment:
      POSTGRES_DB: ${POSTGRES_DB:-baiti}
      POSTGRES_USER: ${POSTGRES_USER:-postgres}
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD:?set in .env}
      # consumed by db-init/01_roles.sh on FIRST container start only
      DB_APP_PASSWORD: ${DB_APP_PASSWORD:?set in .env}
      DB_MIGRATOR_PASSWORD: ${DB_MIGRATOR_PASSWORD:?set in .env}
    ports:
      - "5432:5432"
    volumes:
      - baiti_pgdata:/var/lib/postgresql/data
      - ./db-init:/docker-entrypoint-initdb.d:ro
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U ${POSTGRES_USER:-postgres} -d ${POSTGRES_DB:-baiti}"]
      interval: 5s
      timeout: 3s
      retries: 10

  pgadmin:
    image: dpage/pgadmin4
    container_name: baiti-pgadmin
    profiles: ["tools"]          # opt-in: docker compose --profile tools up -d
    environment:
      PGADMIN_DEFAULT_EMAIL: admin@example.com
      PGADMIN_DEFAULT_PASSWORD: ${PGADMIN_PASSWORD:-admin}
    ports:
      - "5050:80"
    depends_on:
      db:
        condition: service_healthy

volumes:
  baiti_pgdata:

~~~~


## SOURCE: projects/baiti/meeting/01_MEETING_BRIEF.md

SHA256 of original: 74d4bc7adb3262d4d26a2f08ce5bc6d1d784285fd85abc4be3f8ddb89844d67d

~~~~text
# MyComunity — Meeting Brief with Anep

> **Date**: Tonight (2026-04-08)
> **Goal**: Align on vision, stack, collaboration model. Walk away with clear next steps.
> **Time budget**: 60–90 min realistic

---

## Open with this (2 min)

> "I've spent the last few days putting together a full SDLC plan for MyComunity — schema, architecture, CI/CD, the works. Before I write any code I want to walk you through it and make sure we're aligned. Three big things I need your input on tonight: **vision**, **stack**, and **how we work together**."

Don't show the full plan. Show the **3 pages** (this brief + stack rationale + pitch). Offer the full plan as a follow-up if he wants to dig in.

---

## 1. Vision alignment (15 min) — most important

The data model PDF you sent suggests a real condo management system. I want to confirm a fundamental question:

**Is MyComunity a system for ONE condo, or a SaaS platform that serves MANY condos?**

This is not a small detail. It changes:
- How the database is structured (every table needs a `tenant_id`)
- How users log in (which condo are they from?)
- How we eventually sell or deploy it
- How much work the foundation takes

**My recommendation: SaaS / multi-tenant from day 1.** Reasons:
- Real condo management products (e.g. Buildium, AppFolio, JaagaPP) are all multi-tenant
- It's massively cheaper to build it right at the start than retrofit it later
- It opens the door to a real product / income stream
- It's a stronger portfolio piece for both of us

**Decision needed tonight**: single-condo or multi-tenant SaaS?

---

## 2. Scope of MVP (15 min)

The data model has 22 tables. We can't build all of them at once. I'm proposing this MVP:

**Phase 1 (must-have for v1.0)**:
1. Auth + RBAC (login, roles, permissions)
2. Property setup (blocks, units)
3. Residents + family members
4. Bills + payments
5. Complaints + maintenance requests

**Phase 2 (after v1.0 ships)**:
6. Facility booking
7. Visitor management
8. Announcements + events
9. Notifications
10. Activity logs / audit

**Decision needed**: Does Anep agree with this split? Anything he wants moved between phases?

---

## 3. Tech stack (10 min)

Already chose: **Spring Boot 3 + Java 17 + Maven + PostgreSQL 16 + React 18 + TypeScript + Vite + Tailwind**.

See `02_STACK_RATIONALE.md` for the full "why". Talking points:

- **Spring Boot, not Laravel**: I know Laravel from CREAMS but Spring Boot is enterprise-grade, has stronger typing, and the JPA/Hibernate stack handles the 22-table model with rich relationships better.
- **React, not Vue/Angular**: Because **after web ships, we port to mobile via React Native** — the auth flow, API client, types, and hooks layer come with us.
- **PostgreSQL, not MySQL**: Row-Level Security is built-in. For multi-tenant this is non-negotiable — even a SQL injection cannot leak data across condos.
- **Monorepo (backend + frontend in one repo)**: Schema, API, and client stay in lockstep. Industry standard for this size.

**Decision needed**: Anep aligned? Any preferences I should know?

---

## 4. Collaboration model (15 min) — biggest source of friction if unclear

These need explicit answers tonight, not assumptions:

| Question | My proposal | His call |
|---|---|---|
| **Who does what** | I lead backend (Spring Boot, schema, auth). He leads frontend (React UI). Both review each other's PRs. |  |
| **Repo location** | `github.com/FaisalHanafi98/MyComunity` (private) — or shared org if he wants joint ownership |  |
| **Branching** | `main` protected, `dev` for integration, `feature/*` for work |  |
| **Code review** | Every change goes through PR; min 1 approval before merge |  |
| **Communication channel** | WhatsApp for quick stuff, GitHub Issues for tracked work |  |
| **Meeting cadence** | Weekly 30-min sync (e.g. Sunday evening) |  |
| **Decision authority** | Stack/architecture: I propose, both agree. Product/scope: he proposes (he knows the domain better?), both agree. |  |
| **Naming the project** | "MyComunity" or rename? PDF spelling has one 'm'. Keep it or fix to "MyCommunity"? |  |

---

## 5. Timeline & commitment (10 min)

Be honest with him AND yourself. Don't over-promise.

**Realistic**:
- I can put in ~6 hours/week (evenings + weekend mornings) given my Accenture job
- His availability: ASK HIM
- Phase 0–7 of the plan (env, scaffold, schema, auth, frontend, CI/CD): **4–6 weekends**
- First working demo (login + create resident + create complaint): **6–8 weeks**
- v1.0 MVP: **3–4 months**

**Decision needed**: Does this timeline work for him? What does he expect?

---

## 6. Open questions to resolve tonight (5 min)

Hand him this list. Don't try to answer them all — just identify which are blockers.

1. ✅/❌ Multi-tenant from day 1?
2. ✅/❌ MVP scope (5 modules above)?
3. ✅/❌ Stack OK?
4. ✅/❌ Repo under `FaisalHanafi98` or shared org?
5. Project name: `MyComunity` or `MyCommunity`?
6. Billing currency: MYR only or multi-currency?
7. Languages: English only, or English + Bahasa Malaysia?
8. Deployment target: Where should v1.0 live? (Railway, Render, Fly.io, or VPS — can defer)

---

## 7. After the meeting — concrete next steps

If he agrees to everything, **next 48 hours**:
1. I install dev environment (Java 17, Maven, Node, Docker, gh)
2. Rename `Anep's Project` → `MyComunity` (or `MyCommunity`)
3. Create local git repo (no GitHub push yet — wait for his confirmation on repo location)
4. Scaffold Spring Boot backend + Vite React frontend
5. Send him the first commit for review

If he disagrees on something major (e.g. wants Laravel, wants single-tenant), pause and re-plan together.

---

## 8. Things to NOT say tonight

- Don't dive into Hibernate annotations or React hooks. He doesn't need to hear it. Save that for code review.
- Don't say "I already wrote all the migrations." (You haven't.) Just say "the schema is mapped out."
- Don't promise dates you can't hit. Add 30% buffer to everything.
- Don't over-sell. Be a partner, not a vendor.

---

## 9. Things to LISTEN for

- Does he have a strong preference you haven't heard before? (e.g. "I really wanted to learn Vue")
- Does he have a deadline you don't know about? (e.g. final year project, resume need)
- Is there a third party expecting this? (his condo MC? a friend who runs property management?)
- What does success look like for HIM? (Portfolio piece? Real product? Learning experience?)

These shape everything.

---

## 10. Closing line (1 min)

> "Cool. So my action items are: install the env, scaffold the project, send you the first commit by [DAY]. Your action items are: [whatever he commits to]. Same time next week?"

Walk away with **his action items written down**. If there are none, that's a red flag.

~~~~


## SOURCE: projects/baiti/meeting/02_STACK_RATIONALE.md

SHA256 of original: 2a8dda3a18bec5afb2dd97fa0b184925f32ecede9a01a280f3af740b752c1db6

~~~~text
# MyComunity — Tech Stack Rationale

> **Purpose**: Convince Anep (and yourself) that the chosen stack is the right call. Use this in the meeting if he questions a choice. Each section ends with a one-line summary you can say out loud.

---

## TL;DR

**Spring Boot 3 (Java 17, Maven) + PostgreSQL 16 + React 18 (TypeScript, Vite, Tailwind) + Multi-tenant SaaS architecture from day 1.**

This stack is what serious condo management products are built on. It scales, it's hireable, it ports to mobile, and it's secure-by-default for multi-tenant SaaS.

---

## 1. Why Spring Boot (backend)

### What it is
Java's most popular web framework. Built by Pivotal/VMware. Used by every major bank, telco, government system in Malaysia (Maybank, RHB, Touch 'n Go, MyEG, LHDN systems). Enterprise standard.

### Why for MyComunity specifically
1. **Type safety**: Java's strict typing catches whole classes of bugs at compile time. For a 22-table schema with FK relationships everywhere, this matters.
2. **JPA / Hibernate**: ORM that maps Java classes to database tables — same idea as Laravel Eloquent but more powerful. Handles complex relationships (one-to-many, many-to-many, self-referential) cleanly.
3. **Spring Security**: Industry-standard auth/authz. JWT, RBAC, method-level permission checks. Not a hand-rolled solution.
4. **Mature multi-tenancy support**: Hibernate has built-in tenant filters; combined with PostgreSQL RLS we get bulletproof isolation.
5. **Rich testing ecosystem**: JUnit 5 + Testcontainers lets us test against a real PostgreSQL in CI, not mocks.
6. **Hireability**: Spring Boot on a CV opens doors at every enterprise in KL/Singapore.

### Why not Laravel?
- I already have Laravel on my CV via CREAMS. Adding another Laravel project = portfolio repetition.
- Spring Boot is more aligned with where I want to grow professionally (enterprise dev, financial systems).
- For Anep: Java is broadly more in-demand in Malaysia for graduate-level enterprise jobs.

### Why not Node.js / Express?
- We'd lose static typing without TypeScript on the backend, and adding TS to Node is more setup than picking Java directly.
- Node's ecosystem moves too fast — enterprise SaaS prefers stable LTS frameworks.
- JPA has no real Node equivalent for complex relational models. Prisma is good but not at the same maturity for 22-table apps with rich auditing.

### Why not Django / FastAPI (Python)?
- Multi-tenant story is weaker out of the box.
- Slower in-VM execution than JVM for compute-heavy paths (less critical here, but matters at scale).
- Anep and I have less Python experience.

> **One-liner for the meeting**: *"Spring Boot is what every bank in Malaysia runs on. It handles 22 tables, RBAC, and JWT auth out of the box, and it's what I want on my CV next."*

---

## 2. Why PostgreSQL (database)

### What it is
The most powerful open-source relational database. Used by Apple, Spotify, Reddit, Instagram, NASA, every fintech you can name.

### Why for MyComunity specifically
1. **Row-Level Security (RLS)**: PostgreSQL can enforce "user X can only see rows where tenant_id = X" at the database layer. **This is non-negotiable for multi-tenant SaaS.** Even if our application code has a bug, the database refuses to leak data across condos.
2. **JSONB columns**: For flexible fields (e.g. complaint metadata, notification payloads) we get JSON queries with B-tree indexing.
3. **UUID primary keys**: Native UUID type. No sequential IDs that leak business info ("you have 47 condos, that's nothing").
4. **Strong consistency + ACID**: Financial data (bills, payments) must never be lost or duplicated. PostgreSQL is bulletproof here.
5. **Free, no licensing surprises**: Unlike Oracle, MS SQL Server, or even MySQL (Oracle-owned, license traps).

### Why not MySQL / MariaDB?
- No native RLS. Application-only tenant filtering = one bug from a leak.
- Weaker JSON support.
- Smaller advanced feature set (CTEs, window functions, partial indexes).

### Why not MongoDB?
- 22 tables with FK relationships = relational data. Forcing it into documents is fighting the model.
- No real transactions across collections (until recently, and still painful).

> **One-liner**: *"PostgreSQL has built-in row-level security. For multi-tenant, that's the difference between safe and one-bug-from-disaster."*

---

## 3. Why React + TypeScript + Vite (frontend)

### What it is
React = UI library by Meta, by far the most popular frontend tool in the world.
TypeScript = JavaScript with types. Catches errors before runtime.
Vite = the modern build tool. Replaces webpack. 100x faster.

### Why for MyComunity specifically
1. **Mobile portability**: React Native uses the same language, same hooks, same patterns. **When we ship the mobile app, our auth flow, API client, types, and business logic come with us.** UI gets rewritten for native, but the brain is shared.
2. **Type safety end to end**: TypeScript on the frontend + auto-generated types from the backend's OpenAPI spec = if I rename a field on the backend, the frontend stops compiling. No silent breakage.
3. **Component model**: Reusable building blocks. The 22-table app has lots of repeating UI patterns (forms, tables, modals) — components let us build once, use everywhere.
4. **TanStack Query**: Manages server state (loading, caching, refetching) without writing useEffect spaghetti. Cuts our frontend complexity in half.
5. **Vite**: Dev server starts in <1 sec, hot reload is instant. Way better DX than CRA or webpack-based setups.
6. **Hireability**: React is the #1 frontend skill on every job post in Malaysia.

### Why not Vue?
- Smaller ecosystem, fewer libraries, less mobile portability.
- Not a deal-breaker, but React wins on team familiarity and React Native path.

### Why not Angular?
- Too heavy for an MVP. Bigger learning curve. Slower to iterate.
- Older enterprise feel. Not where the industry is moving.

### Why not Next.js?
- We don't need SSR/SSG. This is a CRUD app behind login.
- Vite + React Router is simpler and the right tool for the job.

> **One-liner**: *"React because we're going to ship a mobile app next, and React Native lets us reuse 80% of the brain — auth, API, hooks, types — when we get there."*

---

## 4. Why multi-tenant from day 1

### What it means
One deployment of MyComunity serves multiple condos. `condoA.mycomunity.app` and `condoB.mycomunity.app` are the same backend, same database, but their data is **completely isolated**.

### Why
1. **Real condo SaaS works this way**. Buildium, AppFolio, JaagaPP — every successful condo platform is multi-tenant. Single-tenant doesn't scale as a business.
2. **Cheaper to do upfront**. Adding `tenant_id` to every table later = nightmare migration. Doing it now = 5 minutes per table.
3. **Sellable / commercial potential**. If we want to actually license this to condos in the future, multi-tenant is the only model that works.
4. **Stronger portfolio piece**. "I built a multi-tenant SaaS with row-level security and three-layer tenant isolation" is a much stronger interview story than "I built a CRUD app."

### How we make it bulletproof — Three-layer defence
| Layer | What it does |
|---|---|
| **1. JWT claim** | Every login token carries `tenantId`. Frontend can't fake it without breaking the token signature. |
| **2. Application context** | Spring Boot reads `tenantId` from JWT, sets it in a `TenantContext` (per-request thread-local). All queries auto-scope. |
| **3. Database RLS** | PostgreSQL row-level security policies enforce `tenant_id = current_setting('app.current_tenant')` on every query. **Even raw SQL or a bug in our code cannot leak data.** |

If layer 1 fails, layer 2 catches it. If layer 2 fails, layer 3 catches it. Three independent failures required for a leak. That's defence in depth.

> **One-liner**: *"Three layers — JWT, app context, database RLS — protect tenant data. A single bug can't leak across condos."*

---

## 5. Why a monorepo (one repo, two modules)

```
MyComunity/
├── backend/    (Spring Boot)
├── frontend/   (React)
└── infra/      (docker-compose)
```

### Why
- Schema, API, and client stay in lockstep. One PR can change all three at once.
- One CI pipeline, one issue tracker, one place to look.
- Industry standard for full-stack apps of this size (Vercel does it, Netlify does it, every startup does it).

### Why not two separate repos?
- API contract drift: backend changes, frontend doesn't know.
- Two PR review processes for what's logically one change.
- Annoying when you need to coordinate releases.

> **One-liner**: *"One repo, one CI, one source of truth. Backend and frontend ship together."*

---

## 6. What we're explicitly NOT using (and why)

| Tool | Why not |
|---|---|
| Microservices | Premature for one team. Monolith first, split later if needed. |
| Kubernetes | Massive overkill. Docker Compose in dev, single VM/PaaS in prod. |
| GraphQL | REST + OpenAPI is simpler and matches mobile better. |
| Redux | TanStack Query + Zustand cover server + client state with way less boilerplate. |
| Webpack | Vite is the modern answer. |
| jQuery | It's 2026. Move on. |
| MongoDB | Wrong tool for relational data. |
| Firebase | Vendor lock-in, hard to multi-tenant correctly, expensive at scale. |

---

## 7. Honest risks (be upfront with Anep)

| Risk | Reality |
|---|---|
| Spring Boot has a learning curve | Yes. ~2 weeks of pain, then productive. I've used it on Portfolio project so I can carry the team through it. |
| Multi-tenant adds upfront complexity | Yes. ~30% more setup work. Pays for itself in week 4. |
| Java is verbose vs PHP/JS | True. Lombok + Spring annotations cut 60% of the boilerplate. |
| Two-language stack (Java + TS) = context switching | Yes. Mitigated by clean separation of backend/frontend. Common in real teams. |
| Hosting Spring Boot is more expensive than PHP | True for cheap shared hosting. Not true for modern PaaS (Railway, Fly.io ~$5/mo for our scale). |

---

## 8. The pitch in three sentences

> "MyComunity is going to be a multi-tenant SaaS for condo management — Spring Boot backend, PostgreSQL with row-level security, React frontend, mobile app coming after web ships. The stack is enterprise-grade, hireable, and lets us reuse 80% of the work when we go to mobile. I've already mapped the schema, the architecture, the CI pipeline, and the rollout plan — I just need your buy-in tonight before I write a single line of code."

That's the meeting in three sentences.

~~~~


## SOURCE: projects/baiti/meeting/03_SPRINGBOOT_REFRESHER.md

SHA256 of original: 4c8daba9a3a355861ff046c0cd06756c687f7c278eb48901816e4e75565ba474

~~~~text
# Spring Boot 3 — Refresher Cheat Sheet

> **Audience**: You (Faisal). You know Laravel deeply. This file translates Laravel concepts to Spring Boot equivalents and gives you the high-density basics you need to talk Spring Boot confidently and write your first endpoint without hesitation.

---

## 1. Mental model: Laravel → Spring Boot

| Laravel | Spring Boot | Notes |
|---|---|---|
| `composer install` | `mvn install` (or `mvn clean install`) | Maven is the build tool. `pom.xml` = `composer.json`. |
| `php artisan serve` | `mvn spring-boot:run` | Starts the embedded Tomcat server. Default port 8080. |
| Routes in `routes/web.php` | `@RestController` annotated classes | No central route file. Routes are defined inline on controller methods. |
| `App\Http\Controllers\UserController` | `UserController` class with `@RestController` | Same idea, different syntax. |
| Eloquent model `User extends Model` | JPA entity `class User { @Id ... }` | Same idea: object ↔ database row. |
| `User::where('email', $x)->first()` | `userRepository.findByEmail(x)` | Repository methods are auto-generated from method names. |
| Middleware | `Filter` or `Interceptor` | Same purpose: run before/after a request. |
| `php artisan make:migration` | Flyway SQL files in `src/main/resources/db/migration/` | Hand-written SQL, run automatically on app start. |
| `.env` file | `application.yml` + `application-dev.yml` + env vars | Profile-based configuration. |
| Service Container / DI | Spring's `@Service` + `@Autowired` (or constructor injection) | Same DI concept, more annotations. |
| Eloquent relationships | `@OneToMany`, `@ManyToOne`, `@ManyToMany` | Annotations on entity fields. |
| Form Request validation | `@Valid` + Bean Validation annotations (`@NotNull`, `@Email`, `@Size`) | Validation lives on the DTO. |
| `php artisan tinker` | Spring Boot DevTools + IDE debugger | No interactive REPL by default. |
| Blade templates | We're not using Blade — frontend is React | N/A |
| `auth()->user()` | `SecurityContextHolder.getContext().getAuthentication()` | More verbose, same concept. |
| `Gate::allows()` | `@PreAuthorize("hasPermission(...)")` | Annotation on the method. |

**Key mental shift**: In Spring Boot, you **annotate** what you want. There's much less manual wiring than Laravel because Spring's container does it for you. The framework feels heavier at first because of the annotations, but once you're past the syntax it's the same MVC + ORM + DI pattern.

---

## 2. Project structure (what lives where)

```
backend/
├── pom.xml                              # Maven config — like composer.json
├── src/
│   ├── main/
│   │   ├── java/my/comunity/            # Your code
│   │   │   ├── MyComunityApplication.java   # Entry point (has main())
│   │   │   ├── config/                  # @Configuration classes
│   │   │   ├── common/                  # Shared utilities, base classes
│   │   │   ├── security/                # JWT, filters, SecurityConfig
│   │   │   ├── tenancy/                 # TenantContext, tenant resolver
│   │   │   ├── property/                # blocks, units (controller/service/repo/entity/dto)
│   │   │   ├── people/                  # users, residents, ...
│   │   │   └── ...
│   │   └── resources/
│   │       ├── application.yml          # Base config
│   │       ├── application-dev.yml      # Dev overrides
│   │       ├── application-prod.yml     # Prod overrides
│   │       └── db/migration/            # Flyway SQL files (V1__..., V2__...)
│   └── test/
│       └── java/my/comunity/            # JUnit 5 tests, mirrors main/
└── target/                              # Compiled output (gitignored)
```

---

## 3. The 4 layers of a feature

For every domain feature (e.g. complaints), you write 4 things:

```
1. Entity        → maps to a database table
2. Repository    → handles DB queries (interface only — Spring writes the impl)
3. Service       → business logic
4. Controller    → HTTP endpoints (REST)
```

Plus 1 or 2 DTOs (request/response shapes — what the frontend sends/receives).

### Example: a Complaint feature

#### 3.1 Entity
```java
@Entity
@Table(name = "complaints")
@Getter @Setter                          // Lombok — generates getters/setters
@NoArgsConstructor @AllArgsConstructor
public class Complaint extends TenantAwareBaseEntity {

    @Column(nullable = false)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Enumerated(EnumType.STRING)
    private ComplaintStatus status;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "category_id")
    private ComplaintCategory category;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "submitted_by_id")
    private User submittedBy;
}
```

Annotations decoded:
- `@Entity` = "this class maps to a database table"
- `@Table(name = "complaints")` = "the table is called complaints"
- `@Column(nullable = false)` = `NOT NULL` constraint
- `@ManyToOne` = "many complaints belong to one user/category" (Eloquent's `belongsTo`)
- `@Getter @Setter` = Lombok generates `getTitle()`, `setTitle(...)`, etc. — saves 30 lines of boilerplate per class

#### 3.2 Repository
```java
public interface ComplaintRepository extends JpaRepository<Complaint, UUID> {

    // Spring auto-generates the SQL from the method name
    List<Complaint> findByStatus(ComplaintStatus status);

    Page<Complaint> findBySubmittedBy(User user, Pageable pageable);

    @Query("SELECT c FROM Complaint c WHERE c.category.id = :categoryId AND c.status = 'OPEN'")
    List<Complaint> findOpenByCategory(@Param("categoryId") UUID categoryId);
}
```

That's it. **No implementation class needed.** Spring writes the SQL and the impl at runtime. Method-name → SQL is one of Spring's killer features.

#### 3.3 Service
```java
@Service
@RequiredArgsConstructor                 // Lombok — generates constructor with all final fields
public class ComplaintService {

    private final ComplaintRepository complaintRepository;
    private final NotificationService notificationService;

    @Transactional
    public Complaint create(CreateComplaintRequest request, User submittedBy) {
        Complaint complaint = new Complaint();
        complaint.setTitle(request.title());
        complaint.setDescription(request.description());
        complaint.setStatus(ComplaintStatus.OPEN);
        complaint.setSubmittedBy(submittedBy);

        Complaint saved = complaintRepository.save(complaint);
        notificationService.notifyManagersOfNewComplaint(saved);
        return saved;
    }

    @Transactional(readOnly = true)
    public Page<Complaint> listForUser(User user, Pageable pageable) {
        return complaintRepository.findBySubmittedBy(user, pageable);
    }
}
```

- `@Service` = "this is a Spring-managed bean" — DI container will inject it where needed
- `@Transactional` = wraps the method in a DB transaction (rollback on exception)
- `@RequiredArgsConstructor` = Lombok generates the constructor; Spring uses constructor injection automatically (no `@Autowired` needed)

#### 3.4 Controller
```java
@RestController
@RequestMapping("/api/complaints")
@RequiredArgsConstructor
public class ComplaintController {

    private final ComplaintService complaintService;

    @PostMapping
    @PreAuthorize("hasPermission(null, 'COMPLAINT_CREATE')")
    public ResponseEntity<ComplaintResponse> create(
            @Valid @RequestBody CreateComplaintRequest request,
            @AuthenticationPrincipal User currentUser) {
        Complaint created = complaintService.create(request, currentUser);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ComplaintResponse.from(created));
    }

    @GetMapping
    public Page<ComplaintResponse> list(
            @AuthenticationPrincipal User currentUser,
            Pageable pageable) {
        return complaintService.listForUser(currentUser, pageable)
                .map(ComplaintResponse::from);
    }
}
```

- `@RestController` = "every method returns JSON, not a view"
- `@RequestMapping("/api/complaints")` = base URL for this controller
- `@PostMapping`, `@GetMapping`, `@PutMapping`, `@DeleteMapping` = HTTP verbs
- `@Valid` = run Bean Validation on the incoming request body
- `@AuthenticationPrincipal` = inject the logged-in user from Spring Security
- `@PreAuthorize` = method-level permission check (throws 403 if user lacks permission)

#### 3.5 DTOs
```java
// Request — what the frontend sends
public record CreateComplaintRequest(
        @NotBlank @Size(max = 200) String title,
        @NotBlank String description,
        @NotNull UUID categoryId
) {}

// Response — what we send back
public record ComplaintResponse(
        UUID id,
        String title,
        String description,
        String status,
        Instant createdAt
) {
    public static ComplaintResponse from(Complaint c) {
        return new ComplaintResponse(
                c.getId(), c.getTitle(), c.getDescription(),
                c.getStatus().name(), c.getCreatedAt()
        );
    }
}
```

Java `record` = immutable data class, one line. Use it for DTOs always.

---

## 4. Annotations you'll see daily — the cheat sheet

| Annotation | Used on | Means |
|---|---|---|
| `@SpringBootApplication` | Main class | "This is a Spring Boot app." Includes `@Configuration`, `@ComponentScan`, `@EnableAutoConfiguration`. |
| `@RestController` | Class | This class handles HTTP, returns JSON. |
| `@Service` | Class | Spring-managed business logic class. |
| `@Repository` | Interface | Spring-managed DB access interface. |
| `@Component` | Class | Generic Spring-managed class (use `@Service` or `@Repository` when you can). |
| `@Configuration` | Class | This class defines beans (e.g. SecurityConfig). |
| `@Bean` | Method (inside `@Configuration`) | Defines a single Spring-managed object. |
| `@Autowired` | Field/constructor | Inject a bean. (Prefer constructor injection — Lombok's `@RequiredArgsConstructor` handles it.) |
| `@Entity` | Class | JPA entity (DB table). |
| `@Table(name=...)` | Class | Specify table name. |
| `@Id` | Field | Primary key. |
| `@GeneratedValue` | Field | Auto-generate the ID. |
| `@Column` | Field | DB column config (nullable, length, name). |
| `@OneToMany` `@ManyToOne` `@ManyToMany` | Field | Relationships. |
| `@JoinColumn` | Field | FK column name. |
| `@Transactional` | Method/class | Wrap in DB transaction. |
| `@Valid` | Method param | Validate the incoming object. |
| `@RequestBody` | Method param | Parse the HTTP body as JSON into this object. |
| `@PathVariable` | Method param | Extract from URL: `/users/{id}` → `@PathVariable UUID id` |
| `@RequestParam` | Method param | Extract query string: `?page=2` → `@RequestParam int page` |
| `@PreAuthorize("...")` | Method | Permission check before the method runs. |
| `@AuthenticationPrincipal` | Method param | Inject the logged-in user. |
| `@Profile("dev")` | Class/method | Only active in the `dev` profile. |
| `@Value("${app.foo}")` | Field | Inject from `application.yml`. |

---

## 5. application.yml — config explained

```yaml
spring:
  application:
    name: mycomunity

  datasource:
    url: jdbc:postgresql://localhost:5432/mycomunity
    username: mycomunity
    password: ${DB_PASSWORD}              # From env var
    driver-class-name: org.postgresql.Driver

  jpa:
    hibernate:
      ddl-auto: validate                  # Don't auto-create tables — Flyway owns the schema
    show-sql: false
    properties:
      hibernate:
        format_sql: true

  flyway:
    enabled: true
    locations: classpath:db/migration

server:
  port: 8080

logging:
  level:
    my.comunity: DEBUG
    org.springframework.security: INFO
```

`application-dev.yml` overrides this for dev (e.g. `show-sql: true`). `application-prod.yml` for prod (e.g. real DB credentials from env vars only).

---

## 6. Security in 30 seconds

```java
@Configuration
@EnableWebSecurity
@EnableMethodSecurity                   // Enables @PreAuthorize
@RequiredArgsConstructor
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtFilter;

    @Bean
    SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        return http
            .csrf(csrf -> csrf.disable())                       // Stateless API, no CSRF
            .sessionManagement(s -> s.sessionCreationPolicy(STATELESS))
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/api/auth/**").permitAll()    // Public
                .requestMatchers("/api/admin/**").hasRole("SUPER_ADMIN")
                .anyRequest().authenticated())
            .addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class)
            .build();
    }

    @Bean PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder(12);
    }
}
```

Flow:
1. Request arrives → `JwtAuthenticationFilter` extracts JWT from `Authorization: Bearer <token>` header
2. Validates the JWT signature
3. Loads the user via `UserDetailsService`
4. Sets `SecurityContextHolder` with the authenticated user
5. The controller method runs; `@PreAuthorize` checks permissions
6. Done

---

## 7. Testing in Spring Boot — the modern way

```java
@SpringBootTest
@AutoConfigureMockMvc
@Testcontainers
class ComplaintControllerTest {

    @Container
    static PostgreSQLContainer<?> postgres = new PostgreSQLContainer<>("postgres:16");

    @DynamicPropertySource
    static void datasource(DynamicPropertyRegistry r) {
        r.add("spring.datasource.url", postgres::getJdbcUrl);
        r.add("spring.datasource.username", postgres::getUsername);
        r.add("spring.datasource.password", postgres::getPassword);
    }

    @Autowired MockMvc mockMvc;

    @Test
    @WithMockUser(authorities = "COMPLAINT_CREATE")
    void create_complaint_returns_201() throws Exception {
        mockMvc.perform(post("/api/complaints")
                .contentType("application/json")
                .content("""
                    {"title":"Lift broken", "description":"...", "categoryId":"..."}
                """))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.title").value("Lift broken"));
    }
}
```

Testcontainers spins up a **real PostgreSQL in Docker** for the test. Way better than mocks. CI runs it automatically.

---

## 8. The 5 commands you'll run all the time

```bash
mvn clean install         # Full build + tests
mvn spring-boot:run       # Start the app (dev profile)
mvn test                  # Just unit tests
mvn verify                # Unit + integration tests
mvn dependency:tree       # Why is this dep here?
```

---

## 9. Common pitfalls (and how to avoid them)

| Pitfall | Fix |
|---|---|
| Forgetting `@Transactional` on a service method that does multiple writes | Always annotate write methods. |
| Loading a lazy relationship outside a transaction → `LazyInitializationException` | Either keep the transaction open longer, or eagerly fetch with `JOIN FETCH` in the query. |
| Returning JPA entities directly from controllers | Always map to DTOs. Entities leak internal structure and cause infinite serialization loops on bidirectional relationships. |
| Using `@Autowired` on fields | Use constructor injection (`@RequiredArgsConstructor`) — easier to test, immutable. |
| Editing an existing Flyway migration file | NEVER. Always add a new `Vn__` file. Editing an applied migration breaks the checksum. |
| Forgetting the `tenant_id` filter on a query | Don't write raw SQL; trust JPA + RLS. |
| Logging sensitive data | Never log passwords, JWTs, or personal data. |

---

## 10. The one-page mental model

**Request comes in** → Spring routes to a `@RestController` method → `@PreAuthorize` checks permissions → method calls a `@Service` → service calls a `@Repository` → repo runs JPA query against PostgreSQL → result flows back up → controller maps entity to DTO → JSON returned.

**That's the whole framework.** Everything else is config and annotations.

---

## 11. If Anep asks you to explain Spring Boot in 60 seconds

> "Spring Boot is Java's web framework. You annotate classes — `@RestController` for HTTP, `@Service` for business logic, `@Repository` for database access, `@Entity` for tables. The framework wires them together via dependency injection. You write your queries by naming methods on a repository interface and Spring generates the SQL for you. Auth is built in via Spring Security with JWT support. Tests run against a real PostgreSQL via Testcontainers. The whole thing compiles to a single JAR you can deploy anywhere with `java -jar`."

That's it. Don't over-explain. He'll get it.

~~~~


## SOURCE: projects/baiti/meeting/04_REACT_REFRESHER.md

SHA256 of original: 34fb1030f3077d1c022e21a6e56570da4d93dbad1769e5533438a0e9967b159d

~~~~text
# React 18 + TypeScript + Vite — Refresher Cheat Sheet

> **Audience**: You (Faisal). You've used React in Auto-Recruit and you've written TypeScript before. This file is a high-density refresher of the modern React stack we're using on MyComunity, plus the libraries that make it actually pleasant to work with.

---

## 1. The modern React stack (what we're using and why)

| Tool | Purpose | Why this one |
|---|---|---|
| **React 18** | UI library | Industry standard. Hooks-based functional components. |
| **TypeScript** | Static typing | Catches bugs at compile time. Auto-complete everywhere. |
| **Vite** | Dev server + build tool | Replaces webpack. Starts in <1 sec. Hot reload is instant. |
| **React Router v6** | Client-side routing | The routing standard. v6 has a much cleaner API than v5. |
| **TanStack Query** (formerly React Query) | Server state management | Handles loading, caching, refetching, retries — kills 80% of useEffect spaghetti. |
| **Zustand** | Client state (light) | Tiny, fast, no boilerplate. Better than Redux for our scale. |
| **React Hook Form** | Forms | Uncontrolled inputs, fast renders, great DX. |
| **Zod** | Validation schemas | Type-safe validation. Pairs perfectly with React Hook Form. |
| **Axios** | HTTP client | Interceptors for JWT refresh, better error handling than fetch. |
| **Tailwind CSS** | Styling | Utility classes. No more naming CSS classes. Fast iteration. |
| **Headless UI** | Unstyled accessible components | Modals, dropdowns, tabs — accessible by default, style with Tailwind. |
| **Vitest** | Test runner | Vite-native. Same API as Jest, way faster. |
| **React Testing Library** | Component testing | Tests behavior, not implementation. |

---

## 2. Functional components — the only kind we write

```tsx
// ❌ Old class style — don't write this
class Counter extends React.Component { ... }

// ✅ Modern functional component
import { useState } from 'react';

type CounterProps = {
  initialValue?: number;
  onChange?: (value: number) => void;
};

export function Counter({ initialValue = 0, onChange }: CounterProps) {
  const [count, setCount] = useState(initialValue);

  const increment = () => {
    const next = count + 1;
    setCount(next);
    onChange?.(next);
  };

  return (
    <button
      onClick={increment}
      className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
    >
      Count: {count}
    </button>
  );
}
```

Notes:
- Props are typed via a `type` (or `interface`)
- `useState` returns `[currentValue, setterFunction]`
- Optional props get defaults via destructuring (`initialValue = 0`)
- `onChange?.(next)` = optional chaining (only call if `onChange` was passed)
- Tailwind classes are inline — no separate CSS file

---

## 3. The 6 hooks you'll use 95% of the time

### `useState` — local state
```tsx
const [open, setOpen] = useState(false);
```

### `useEffect` — side effects (avoid for fetching — use TanStack Query instead!)
```tsx
useEffect(() => {
  document.title = `Complaints (${count})`;
  return () => {
    // cleanup if needed
  };
}, [count]);  // dependency array — re-run when count changes
```

**Rule**: If you're fetching data with `useEffect`, you're doing it wrong in 2026. Use TanStack Query.

### `useMemo` — expensive computations
```tsx
const filteredComplaints = useMemo(
  () => complaints.filter(c => c.status === 'OPEN'),
  [complaints]
);
```

### `useCallback` — stable function references
```tsx
const handleSubmit = useCallback((data: FormData) => {
  // ...
}, [/* deps */]);
```

Use only when passing callbacks to memoized children. Don't sprinkle it everywhere.

### `useContext` — share data without prop drilling
```tsx
const theme = useContext(ThemeContext);
```

### Custom hooks — extract reusable logic
```tsx
function useDebounce<T>(value: T, delayMs: number): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delayMs);
    return () => clearTimeout(timer);
  }, [value, delayMs]);
  return debounced;
}
```

Custom hooks are just functions that start with `use`. They can call other hooks. They're how you share stateful logic between components.

---

## 4. TypeScript with React — the patterns

### Typing props
```tsx
type ButtonProps = {
  variant: 'primary' | 'secondary' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  onClick: () => void;
  children: React.ReactNode;
};

export function Button({ variant, size = 'md', disabled, onClick, children }: ButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`btn btn-${variant} btn-${size}`}
    >
      {children}
    </button>
  );
}
```

### Typing event handlers
```tsx
const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  setValue(e.target.value);
};

const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
  e.preventDefault();
  // ...
};
```

### Typing API responses (auto-generated from backend!)
We'll use `openapi-typescript` to generate types from the backend's OpenAPI spec. The frontend `api/types.ts` file is **never written by hand** — it's regenerated from the backend. If the backend renames a field, the frontend stops compiling. That's the whole point.

```tsx
import type { components } from './api/types.gen';
type Complaint = components['schemas']['ComplaintResponse'];
```

---

## 5. Data fetching with TanStack Query — the killer library

### Setup (once, in App.tsx)
```tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 60_000 } },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router />
    </QueryClientProvider>
  );
}
```

### Fetching data
```tsx
import { useQuery } from '@tanstack/react-query';

function ComplaintList() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['complaints'],
    queryFn: async () => {
      const response = await axios.get<Complaint[]>('/api/complaints');
      return response.data;
    },
  });

  if (isLoading) return <div>Loading…</div>;
  if (error) return <div>Failed to load complaints</div>;

  return (
    <ul>
      {data?.map(c => <li key={c.id}>{c.title}</li>)}
    </ul>
  );
}
```

**What this gives you for free**:
- Automatic loading state (`isLoading`)
- Automatic error state (`error`)
- Caching (don't re-fetch if you already have it)
- Automatic refetch on window focus
- Deduplication (10 components asking for the same data = 1 request)
- Background refetching to keep data fresh

**Compare to old-school useEffect**:
```tsx
// ❌ The old way — don't do this
const [data, setData] = useState(null);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);

useEffect(() => {
  axios.get('/api/complaints')
    .then(res => setData(res.data))
    .catch(err => setError(err))
    .finally(() => setLoading(false));
}, []);
// 12 lines, no caching, no dedupe, no refetch, easy to break
```

### Mutations (POST/PUT/DELETE)
```tsx
import { useMutation, useQueryClient } from '@tanstack/react-query';

function CreateComplaintForm() {
  const queryClient = useQueryClient();

  const createMutation = useMutation({
    mutationFn: (data: CreateComplaintRequest) =>
      axios.post<Complaint>('/api/complaints', data),
    onSuccess: () => {
      // Refetch the list after creating
      queryClient.invalidateQueries({ queryKey: ['complaints'] });
    },
  });

  return (
    <button
      onClick={() => createMutation.mutate({ title: '...', description: '...', categoryId: '...' })}
      disabled={createMutation.isPending}
    >
      {createMutation.isPending ? 'Creating…' : 'Create'}
    </button>
  );
}
```

---

## 6. Routing with React Router v6

```tsx
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,                    // Shared layout
    children: [
      { index: true, element: <Dashboard /> },  // /
      { path: 'complaints', element: <ComplaintList /> },
      { path: 'complaints/:id', element: <ComplaintDetail /> },
      { path: 'login', element: <Login /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}
```

### Reading URL params
```tsx
import { useParams } from 'react-router-dom';

function ComplaintDetail() {
  const { id } = useParams<{ id: string }>();
  // use id to fetch the specific complaint
}
```

### Navigation
```tsx
import { useNavigate, Link } from 'react-router-dom';

function MyComponent() {
  const navigate = useNavigate();
  return (
    <>
      <Link to="/complaints">All Complaints</Link>
      <button onClick={() => navigate('/complaints/123')}>Go</button>
    </>
  );
}
```

### Protected routes
```tsx
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user } = useAuthStore();
  if (!user) return <Navigate to="/login" replace />;
  return <>{children}</>;
}
```

---

## 7. Forms with React Hook Form + Zod

```tsx
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const schema = z.object({
  title: z.string().min(1, 'Title is required').max(200),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  categoryId: z.string().uuid(),
});

type FormData = z.infer<typeof schema>;   // Auto-derived TypeScript type

function CreateComplaintForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data: FormData) => {
    // data is fully typed and validated
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('title')} placeholder="Title" />
      {errors.title && <span>{errors.title.message}</span>}

      <textarea {...register('description')} placeholder="Description" />
      {errors.description && <span>{errors.description.message}</span>}

      <button type="submit">Submit</button>
    </form>
  );
}
```

Why this combo is amazing:
- One source of truth: Zod schema → both validation AND TypeScript type
- Uncontrolled inputs = fast (no re-render on every keystroke)
- Errors are typed
- Form state managed for you

---

## 8. Global state with Zustand (when you actually need it)

Use Zustand for **client state that multiple components need** (auth user, theme, sidebar open/closed). Use TanStack Query for **server state**. Don't mix the two.

```tsx
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type AuthState = {
  user: User | null;
  token: string | null;
  login: (user: User, token: string) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      login: (user, token) => set({ user, token }),
      logout: () => set({ user: null, token: null }),
    }),
    { name: 'auth-storage' }
  )
);

// Usage in any component:
function Header() {
  const user = useAuthStore(s => s.user);
  const logout = useAuthStore(s => s.logout);
  return <div>{user?.name} <button onClick={logout}>Logout</button></div>;
}
```

That's the entire global state setup. No actions, no reducers, no Provider. Compare to Redux: ~10x less code.

---

## 9. Axios with JWT interceptor

```tsx
import axios from 'axios';
import { useAuthStore } from './stores/auth';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,    // From .env
});

// Attach JWT to every request
api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  // For multi-tenant in dev: attach tenant slug header
  config.headers['X-Tenant-Slug'] = import.meta.env.VITE_TENANT_SLUG;
  return config;
});

// Auto-logout on 401
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      useAuthStore.getState().logout();
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);
```

---

## 10. Tailwind essentials

```tsx
<div className="flex items-center justify-between p-4 bg-white shadow rounded-lg">
  <h2 className="text-xl font-semibold text-gray-900">Complaints</h2>
  <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
    New
  </button>
</div>
```

The mental model:
- `flex items-center justify-between` = flexbox row, vertically centered, space between
- `p-4` = padding 1rem (16px)
- `bg-white` = background white
- `shadow rounded-lg` = drop shadow + 8px border radius
- `text-xl font-semibold` = font size 1.25rem, bold-ish
- `hover:bg-blue-700` = on hover, darker blue

Sizes are on a scale: `0, 1, 2, 3, 4, 6, 8, 12, 16, 24, 32...` where 4 = 1rem.

**You will Google Tailwind classes constantly. That's normal.** The Tailwind docs and the VS Code IntelliSense extension make it fast.

---

## 11. Vite project structure

```
frontend/
├── index.html                    # Entry HTML
├── package.json
├── vite.config.ts
├── tsconfig.json
├── tailwind.config.js
├── src/
│   ├── main.tsx                  # Entry point — renders <App />
│   ├── App.tsx                   # Root component, Router + QueryClient setup
│   ├── api/
│   │   ├── client.ts             # Axios instance
│   │   └── types.gen.ts          # AUTO-GENERATED from backend OpenAPI
│   ├── stores/
│   │   └── auth.ts               # Zustand auth store
│   ├── pages/
│   │   ├── Login.tsx
│   │   ├── Dashboard.tsx
│   │   └── complaints/
│   │       ├── ComplaintList.tsx
│   │       └── ComplaintDetail.tsx
│   ├── components/
│   │   ├── ui/                   # Generic Button, Input, Modal, etc.
│   │   └── complaints/           # ComplaintCard, ComplaintForm, etc.
│   ├── hooks/
│   │   └── useDebounce.ts
│   └── lib/
│       └── utils.ts
└── tests/                        # Vitest tests
```

---

## 12. The 5 commands you'll run

```bash
npm install              # Install deps
npm run dev              # Start Vite dev server (default port 5173)
npm run build            # Production build → dist/
npm run test             # Run Vitest
npm run lint             # ESLint check
```

---

## 13. Common pitfalls

| Pitfall | Fix |
|---|---|
| Fetching data in `useEffect` | Use TanStack Query instead. Always. |
| Mutating state directly (`array.push(...)`) | Use the setter with a new array: `setItems([...items, newItem])` |
| Forgetting `key` prop in lists | Always provide a stable, unique `key` (use `id`, not array index) |
| Putting all state in Redux/Zustand | Server state → TanStack Query. Form state → React Hook Form. Only truly global UI state → Zustand. |
| Re-rendering everything on every keystroke | Use uncontrolled inputs via React Hook Form |
| `useEffect` infinite loops | Check the dependency array. Probably you're setting state that's also a dep. |
| Class components | Don't write them. Functional only. |
| `any` everywhere in TypeScript | Take the time to type properly. `unknown` is better than `any`. |

---

## 14. The mental model in one paragraph

A React app is a tree of functional components. Each component is a function that takes props and returns JSX. State lives in components via `useState` (local) or Zustand (global UI). Server data lives in TanStack Query, which handles fetching, caching, and refetching automatically. Routes are defined in React Router. Forms use React Hook Form with Zod schemas for type-safe validation. Everything is styled with Tailwind utility classes. Vite is the dev server and bundler. TypeScript catches type errors at compile time, and the API types come from the backend's OpenAPI spec so frontend and backend can never drift.

---

## 15. If Anep asks you to explain modern React in 60 seconds

> "Modern React is functional components and hooks — no classes. State is managed with `useState` for local stuff. We use TanStack Query for server data, which gives us caching, loading, and error states for free. Forms are React Hook Form plus Zod for validation. Routing is React Router v6. Styling is Tailwind utility classes. TypeScript everywhere, and the API types come straight from the backend's OpenAPI spec so they can't drift. Vite is the build tool — way faster than webpack. Tests run on Vitest. The whole stack is the current industry standard, and it ports cleanly to React Native when we go mobile."

That's it. He'll get it.

~~~~


## SOURCE: projects/baiti/meeting/05_OUTCOME.md

SHA256 of original: d2de8330a40f0b9aec6c241b8206f7cd8e4eba4afc870079bdc3a2349824436f

~~~~text
# BAiTI — Alignment Outcome (gate G-ANEP resolved)

> **Recorded**: 2026-07-07
> **Basis**: User (Faisal) approval given in the blueprint session — "yes to all of the questions". This supersedes the UNVERIFIED status that `docs/ai-context/` and the 2026-05-19 audit attached to the 2026-04-08 meeting outcome.

## Confirmed decisions

| # | Question (from 01_MEETING_BRIEF.md / blueprint decision register) | Outcome |
|---|---|---|
| 1 | Multi-tenant SaaS from day 1? | **Yes** — as designed in the blueprint |
| 2 | MVP module split (auth/RBAC, property, residents, finance, complaints+maintenance first)? | **Yes** — SRS MoSCoW priorities stand (ASM-2 discharged) |
| 3 | Stack (Spring Boot 3 / Java 17 / PostgreSQL 16 / React 18 + TS + Vite)? | **Yes** — ratified |
| 4 | Collaboration: Faisal backend lead, Anep frontend lead, PR review both ways? | **Yes** — as proposed |
| 5 | Repo location (D2) | **`github.com/FaisalHanafi98/baiti`, private** (recommended option accepted). G-PUSH note: repo creation/push still requires an explicit instruction at that moment (CON-4) |
| 6 | Deployment target (D3) | **Fly.io, Singapore region** (recommended option accepted) — executed at P18/M6 |
| 7 | Project name / folder (G-NAME) | **BAiTI / `baiti`** confirmed. Physical rename pending: the folder was locked by the running session; run after closing it: `Rename-Item "C:\Users\asbou\Desktop\Work\Development\Anep's Project (Baiti)" -NewName "baiti"` |
| 8 | Billing currency / language | MYR-only + currency column; EN-only, i18n-scaffolded (blueprint baselines D4/D5 confirmed) |

## Caveat

These confirmations were given by Faisal. If Anep later raises a differing preference (frontend stack, ownership, scope), reopen the affected decision via a session note here and an update to the blueprint decision register (`docs/blueprint/00_REPOSITORY_INVENTORY.md §5`) — frontend packets (P07+) are the earliest point where his input is load-bearing.

**Gate status: G-ANEP OPEN → CLEARED. Frontend packets are unblocked.**

~~~~


## SOURCE: projects/baiti/MyComunity_PLAN.txt

SHA256 of original: d5058edae1744b490bd8b35767d15d924c821c72bc8a0ba3d9df95cb009c1289

~~~~text
# MyComunity — Deployment-Ready SDLC Plan

> **Project**: MyComunity (community/condominium management system)
> **Path**: `C:\Users\User1\Desktop\Career\Development\Anep's Project` → rename to `MyComunity`
> **Collaborators**: Faisal + Anep
> **Stack (decided)**: Spring Boot 3.x (Java 17, Maven) + PostgreSQL 16 + React 18 (Vite, TypeScript, Tailwind)
> **Tenancy (decided)**: **Multi-tenant from day 1** — SaaS-style, one deployment serves N condos
> **Governance**: Root SOP v2.2.0 (`Development/CLAUDE.md`) — TIER 3/4 discipline, TDD mandatory, 8-actor validation on schema and new modules
> **Mobile rationale**: React frontend chosen to enable React Native port after web MVP stabilizes
> **Commit workflow (decided)**: I draft every commit message → you review and edit → you hand it back → I run the commit. **No pushes** without explicit instruction.
> **Plan persistence (decided)**: This plan is mirrored to a `.txt` file at `C:\Users\User1\Desktop\Career\Development\Anep's Project\MyComunity_PLAN.txt` (will move with the directory rename to `MyComunity\MyComunity_PLAN.txt` in Phase 1). **Maintenance rule**: every edit to the markdown plan file MUST be reflected in the `.txt` mirror in the same turn.

---

## 1. Context

Greenfield project. Only artifact that exists is `MyComunity 1.0 data model.pdf` — a 22-table schema. No code, no repo, no CI. Tech stack is confirmed (Spring Boot + Maven + PostgreSQL + React/TS). Dev environment is **not ready**: Java 8 only (need 17+), no Maven, no Node, no PostgreSQL, no Docker, no `gh` CLI. Goal: produce a complete, CTO-reviewable roadmap to take MyComunity from zero → deployment-ready.

---

## 2. System Understanding

### 2.1 Problem domain
Condominium / community management system covering property, people, finance, complaints, maintenance, facilities, community comms, visitors, and system audit. RBAC is role-permission based (`users → roles → roles_permissions → permissions`).

### 2.2 Data model — 22 tables + tenancy layer (typos corrected from PDF)

**Tenancy addition (not in PDF)**: A new `tenants` table is added as the root entity. **Every domain table gets a `tenant_id UUID NOT NULL REFERENCES tenants(id)` column**, and PostgreSQL Row-Level Security (RLS) policies enforce tenant isolation at the database layer.

| Domain | Tables |
|---|---|
| **Tenancy (new)** | **`tenants`** |
| Property | `blocks`, `units` |
| People / RBAC | `users`, `roles`, `permissions`, `roles_permissions`, `residents`, `family_members` |
| Finance | `bills` (PDF: `billings`), `payments`, `payment_methods` |
| Complaints | `complaints`, `complaint_categories`, `complaint_updates` (PDF: `complaints_updates`) |
| Maintenance | `maintenance_requests` |
| Facilities | `facilities`, `facility_bookings` |
| Community | `announcements`, `events` |
| Visitors | `visitors`, `visitor_pre_registrations` |
| System | `notifications`, `activity_logs` |

**Typo corrections (do NOT replicate from PDF):**
- `residents.resident_type` → enum `OWNER | TENANT`
- `announcements.tittle` → `title`
- `events.tittle` → `title`
- `events.loacation` → `location`
- `notifications.messaage` → `message`
- Normalize `billings` → `bills` throughout

**Tenant scoping rule**: Every FK relationship scoped within same tenant. Composite uniques: `(tenant_id, ...)`. Example: `UNIQUE (tenant_id, email)` on users.

### 2.3 Current state
- Code: 0 lines | Repo: none | Tests: none | CI/CD: none
- Environment: Java 8 only, no Maven/Node/PostgreSQL/Docker/gh
- Sibling projects: `CREAMS/`, `Portfolio/`, `AutoRecruit/`, `RinggitSense/`, `Sen2Nal/`, `PowerBI/`

---

## 3. SOP Compliance Audit (v2.2.0)

| SOP Requirement | Current | Gap |
|---|---|---|
| TDD on all implementation | ❌ | JUnit 5 + Vitest from commit 1 |
| 8-actor validation on new modules | ❌ | Mandatory before every domain module |
| Debuggability | ❌ | SLF4J + Logback, structured JSON logs |
| CI/CD readiness | ❌ | GitHub Actions from day 1 |
| Security (auth, OWASP Top 10) | ❌ | Spring Security + JWT, bcrypt, validation |
| Performance (<200ms queries) | ❌ | Index strategy at migration time |
| No secrets in commits | ⚠️ | `.gitignore` + `.env.example` + git-secrets hook |
| Commit protocol | ⚠️ | Conventional commits, `type(scope): msg` |
| TIER 3/4 pipeline | ⚠️ | `docs/plans/` + `docs/specs/` discipline |
| PDPA compliance | ⚠️ | Anonymized seed data, no real data in repo |

---

## 4. Gap Analysis

### 4.1 CRITICAL (blocks any work)
1. Java 17+ not installed (have Corretto 8)
2. Maven not installed
3. Node.js 18+ not installed
4. PostgreSQL not installed
5. No git repo
6. No project scaffolding

### 4.2 HIGH (risky in production)
7. No authentication/authorization
8. No CI pipeline
9. No database migration tool (Flyway)
10. No secrets management strategy
11. No API contract / OpenAPI spec
12. No containerization
13. No rollback strategy
14. Docker not installed
15. GitHub CLI (`gh`) not installed

### 4.3 MEDIUM
16. No test coverage targets (target: backend ≥70%, frontend ≥60%)
17. No code style enforcement (Spotless / ESLint+Prettier)
18. No commit hooks
19. No observability (Actuator + Prometheus)
20. No API rate limiting / CORS policy
21. No frontend state management decision (TanStack Query + Zustand)

### 4.4 LOW
22. No Storybook
23. No E2E test harness (Playwright later)
24. No performance benchmarks baseline

---

## 5. Solution Decisions

### 5.1 Environment provisioning (winget where possible)
- Java 17 → `winget install Amazon.Corretto.17` (coexist with Java 8 via per-project `JAVA_HOME`)
- Maven → `winget install Apache.Maven`
- Node LTS → `winget install OpenJS.NodeJS.LTS`
- PostgreSQL → run via Docker (preferred — no host pollution)
- Docker Desktop → `winget install Docker.DockerDesktop`
- GitHub CLI → `winget install GitHub.cli`

### 5.2 Repo layout — Monorepo, two modules
```
MyComunity/
├── backend/                    # Spring Boot 3.x (Maven)
│   ├── src/main/java/my/comunity/...
│   ├── src/main/resources/
│   │   ├── application.yml
│   │   ├── application-dev.yml
│   │   ├── application-prod.yml
│   │   └── db/migration/       # Flyway V1__*.sql ...
│   ├── src/test/java/          # JUnit 5 + Testcontainers
│   └── pom.xml
├── frontend/                   # Vite + React 18 + TypeScript
│   ├── src/
│   ├── tests/                  # Vitest + RTL
│   ├── package.json
│   └── vite.config.ts
├── infra/
│   ├── docker-compose.yml      # postgres + pgadmin (dev)
│   ├── Dockerfile.backend
│   └── Dockerfile.frontend
├── docs/
│   ├── specs/                  # Stage 1 brainstorm outputs
│   ├── plans/                  # Stage 2 plan outputs
│   └── adr/                    # Architecture decision records
├── .github/workflows/
│   ├── ci-backend.yml
│   ├── ci-frontend.yml
│   └── cd.yml
├── .gitignore
├── .env.example
├── README.md
├── CLAUDE.md                   # project-specific SOP extension
└── MyComunity_PLAN.txt         # this plan, mirrored from .claude/plans/
```

### 5.3 Backend architecture — Layered, package-by-feature
```
my.comunity
├── config/          # Spring config, security, CORS, OpenAPI
├── common/          # base entities (TenantAwareBaseEntity), error handlers, auditing
├── tenancy/         # TenantContext, tenant resolution filter, tenant CRUD
├── security/        # JWT, filters, UserDetailsService
├── property/        # blocks, units
├── people/          # users, roles, permissions, residents, family
├── finance/         # bills, payments, payment_methods
├── complaints/      # complaints, categories, updates
├── maintenance/     # requests
├── facilities/      # facilities, bookings
├── community/       # announcements, events
├── visitors/        # visitors, pre-registrations
└── system/          # notifications, activity_logs
```

### 5.4 Database migrations — Flyway, one file per table, tenant-aware
- V1: extensions (uuid-ossp, pgcrypto)
- V2: tenants (root tenancy table)
- V3..V24: domain tables, all with `tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT`, indexed
- V25: enable_rls — RLS + `tenant_isolation` policy: `USING (tenant_id = current_setting('app.current_tenant')::uuid)` on every domain table
- V26: seed_roles_permissions (template — copied per tenant on creation)
- V27: seed_dev_data (dev profile only — TWO synthetic tenants for cross-tenant isolation testing)
- V28: refresh_tokens (tenant-scoped)

**RLS is non-negotiable for multi-tenant** — application filtering alone is one bug from a leak.

### 5.5 Authentication & Tenancy — JWT (tenant-scoped) + bcrypt + Spring Security + RLS
- Access token: 15 min, HS256, claims = `userId`, `tenantId`, `roles`, `permissions`
- Refresh token: 7 days, rotating, stored server-side
- bcrypt cost 12
- Endpoints: `POST /auth/login`, `POST /auth/refresh`, `POST /auth/logout`, `GET /auth/me`
- `@PreAuthorize("hasPermission(...)")` method-level

**Tenant resolution flow**:
1. JwtAuthenticationFilter extracts `tenantId` claim from JWT
2. TenantContext (ThreadLocal) set with tenantId
3. Hibernate interceptor sets PG session var: `SET LOCAL app.current_tenant = '<uuid>'`
4. RLS policies enforce isolation (even raw SQL cannot leak)
5. TenantContext cleared in `finally`

**Tenant resolution strategy (decided)**: `X-Tenant-Slug` header in dev, `condoA.mycomunity.app` subdomain in prod. `TenantResolver` interface with two implementations behind Spring profile.

**Tenant onboarding**: `POST /admin/tenants` (super-admin only) creates tenant + copies role/permission templates + seeds initial tenant Admin.

### 5.6 Frontend architecture
- Routing: React Router v6
- Data: TanStack Query + Zustand
- Forms: React Hook Form + Zod
- HTTP: Axios with JWT refresh interceptor
- UI: Tailwind + Headless UI
- API client: auto-generated from backend OpenAPI via `openapi-typescript`

### 5.7 Testing strategy
| Layer | Tool | Target |
|---|---|---|
| Backend unit | JUnit 5 + Mockito | ≥70% lines |
| Backend integration | Spring Boot Test + Testcontainers (Postgres) | All repos + controllers |
| Backend contract | Spring REST Docs → OpenAPI | All endpoints |
| Frontend unit | Vitest + RTL | ≥60% lines |
| Frontend E2E | Playwright (post-MVP) | Critical flows |
| Security | OWASP Dependency-Check + npm audit | Zero high/critical |

**TDD discipline**: Every feature starts with a failing test. Prefer vertical slices (API → service → repo → DB) tested end-to-end with Testcontainers.

---

## 6. Final Architecture

### 6.1 Runtime view (dev)
```
┌─────────────┐       ┌──────────────────┐      ┌────────────────┐
│  Browser    │──────▶│  React (Vite)    │─────▶│ Spring Boot    │
│             │       │  localhost:5173  │      │ localhost:8080 │
└─────────────┘       └──────────────────┘      └───────┬────────┘
                                                        │
                                                        ▼
                                              ┌───────────────────┐
                                              │ PostgreSQL 16     │
                                              │ docker-compose    │
                                              │ localhost:5432    │
                                              └───────────────────┘
```

### 6.2 Request flow (create complaint)
```
User → React form → Axios POST /api/complaints (JWT)
     → Spring Security filter (validate JWT, load user+perms)
     → TenantContext set from JWT claim
     → SET LOCAL app.current_tenant = '<uuid>'
     → ComplaintController (@PreAuthorize("hasPermission('COMPLAINT_CREATE')"))
     → ComplaintService (business rules)
     → ComplaintRepository (JPA, RLS-scoped)
     → PostgreSQL insert
     → ActivityLogService (async audit)
     → NotificationService (notify Manager role)
     → Response DTO → React TanStack Query cache update
```

### 6.3 Module responsibilities
- `security` owns auth; no other module imports JWT internals
- `tenancy` owns TenantContext, resolution filter, tenant CRUD, super-admin endpoints
- `common` owns `TenantAwareBaseEntity` (id, tenantId, createdAt, updatedAt, createdBy, updatedBy)
- Domain modules expose services via interfaces; cross-module calls through interfaces, never repositories
- **Every domain entity extends TenantAwareBaseEntity** — enforced by ArchUnit test in CI

### 6.4 Integration points
| Integration | Protocol | Notes |
|---|---|---|
| Frontend ↔ Backend | REST/JSON over HTTPS (prod) | OpenAPI 3 contract |
| Backend ↔ PostgreSQL | JDBC | HikariCP pool |
| Backend ↔ Email (future) | SMTP | Profile-gated; mock in dev |
| Backend ↔ SMS (future) | Twilio or local | Profile-gated |
| Backend ↔ File storage | Local FS (dev) → S3 (prod) | StorageService interface |

---

## 7. SDLC + CI/CD Plan

### 7.1 Development workflow
```
Story → Brainstorm doc (docs/specs/) → Plan doc (docs/plans/) →
  Feature branch → Failing test → Implementation → Green test →
  Code-reviewer agent → 8-actor validation →
  Draft commit message → USER REVIEWS & EDITS → Commit → PR → CI green → Merge
```

### 7.1.1 Commit Workflow (per user instruction — overrides default auto-commit)
**Mandatory for every commit, no exceptions:**
1. Stage files (specific paths, never `git add -A`)
2. Draft commit message → present to user (do NOT run `git commit` yet)
3. User reviews, edits, hands final message back
4. Run `git commit -m "<final message>"`
5. **No `git push` ever** unless user explicitly says "push"
6. Applies to first commit and every subsequent commit

This supersedes SOP Section 13.3 — no auto-commits, period.

### 7.2 Branching model
- `main` → protected, production-ready
- `dev` → integration branch
- `feature/<slice>` → short-lived, merged via PR
- No direct pushes to `main` or `dev`

### 7.3 CI pipeline — GitHub Actions
**`ci-backend.yml`** (trigger: `backend/**`, `pom.xml`)
1. Checkout
2. Setup JDK 17 (Corretto)
3. Cache `~/.m2`
4. `mvn verify` (unit + integration via Testcontainers)
5. OWASP Dependency-Check
6. Upload JaCoCo coverage
7. Fail if coverage < 70% on changed files

**`ci-frontend.yml`** (trigger: `frontend/**`)
1. Checkout
2. Setup Node 18
3. Cache `node_modules`
4. `npm ci`
5. `npm run lint`
6. `npm run typecheck`
7. `npm run test`
8. `npm run build`
9. `npm audit --audit-level=high`

### 7.4 CD pipeline (stubbed now, activated at MVP)
- Stage 1 — Dev: merge to `dev` → build images → push GHCR → deploy dev env
- Stage 2 — Staging: manual approval → deploy staging → smoke tests
- Stage 3 — Prod: manual approval + checklist → blue/green

### 7.5 Rollback strategy
- DB: no Flyway undo; forward-fix migrations + backups before deploy
- App: previous Docker image tag retained; rollback = re-deploy previous tag
- Trigger: smoke fail, error rate > baseline, or manual

---

## 8. Execution Roadmap

### PHASE 0 — Environment Provisioning (blocks everything)
0.1 Install Corretto 17 via winget, set JAVA_HOME
0.2 Install Maven via winget
0.3 Install Node.js LTS via winget
0.4 Install Docker Desktop via winget
0.5 Install GitHub CLI via winget, `gh auth login`
0.6 Verify Java 8 still works (coexistence check)
**Exit**: all tools reachable; `java -version` shows 17+

### PHASE 1 — Repo Bootstrap
1.1 Rename `Anep's Project` → `MyComunity` (confirm with user)
1.2 `git init`, create `.gitignore`
1.3 Create `README.md`, `.env.example`, `docs/` tree
1.4 Create project `CLAUDE.md` (extends root SOP)
1.5 Create `infra/docker-compose.yml` (postgres:16, pgadmin)
1.6 Draft initial commit message → user edits → commit (NO push)
1.7 GitHub repo creation **deferred** until Anep alignment confirmed
**Exit**: local repo, first commit landed with user-approved message

### PHASE 2 — Backend Scaffolding
2.1 `spring init` (web, data-jpa, security, validation, flyway, actuator, lombok, postgresql, testcontainers)
2.2 Configure `application.yml` with `dev`, `test`, `prod` profiles
2.3 Add Spotless, JaCoCo, OWASP Dependency-Check to `pom.xml`
2.4 Health-check integration test using Testcontainers (TDD baseline)
2.5 Commit (drafted → user-edited → committed)
**Exit**: `mvn verify` green, health endpoint returns 200

### PHASE 3 — Database Schema (tenancy + 22 migrations + RLS + seed)
3.1 V1 extensions
3.2 V2 tenants
3.3 V3 blocks, V4 units
3.4 V5–V8 permissions, roles, roles_permissions, users (UNIQUE (tenant_id, email))
3.5 V9 residents, V10 family_members
3.6 V11–V13 payment_methods, bills, payments
3.7 V14–V16 complaint_categories, complaints, complaint_updates
3.8 V17 maintenance_requests
3.9 V18 facilities, V19 facility_bookings
3.10 V20 announcements, V21 events
3.11 V22 visitors, V23 visitor_pre_registrations
3.12 V24 notifications, V25 activity_logs
3.13 V26 enable_rls (policy on every domain table)
3.14 V27 seed_roles_permissions (template)
3.15 V28 refresh_tokens (tenant-scoped)
3.16 V29 seed_dev_data (TWO synthetic tenants)
3.17 Migration test: Testcontainer postgres → all migrations → assert schema + RLS policies
3.18 **Cross-tenant isolation test**: tenant A query → assert zero rows from tenant B
3.19 Commits per logical group (each drafted → user-edited → committed)
**Exit**: `mvn verify` green, RLS verified, isolation test green

### PHASE 4 — JPA Entities + Repositories
4.1 `TenantAwareBaseEntity` with auditing + `@EntityListeners`
4.2 Entities per migration (one package-by-feature commit at a time)
4.3 `@Repository` interfaces extending `JpaRepository`
4.4 Repository integration tests (Testcontainers)
**Exit**: every table has entity + repo + passing test

### PHASE 5 — Security + Tenancy Module (Auth + RBAC + Tenant Isolation)
5.1 `TenantContext` (ThreadLocal) + `TenantContextFilter`
5.2 `JwtService` (with `tenantId` claim), `JwtAuthenticationFilter`, `SecurityConfig`
5.3 Hibernate interceptor → `SET LOCAL app.current_tenant = '<uuid>'` per request
5.4 `UserDetailsServiceImpl` loading user+permissions, scoped by tenant
5.5 Endpoints: `/auth/login` (resolves tenant from header/subdomain), `/auth/refresh`, `/auth/logout`, `/auth/me`
5.6 Super-admin endpoints: `POST /admin/tenants`, `GET /admin/tenants`
5.7 `@PreAuthorize` wiring + permission evaluator
5.8 Security integration tests:
   - login → protected endpoint → 200
   - wrong role → 403
   - **tenant A user → tenant B resource → 404 (RLS hides it)**
   - super-admin creates tenant → seeded with templates
**Exit**: TIER 4 validation + 8-actor checklist; isolation green at three layers (JWT, service, DB)

### PHASE 6 — Frontend Scaffolding
6.1 `npm create vite@latest frontend -- --template react-ts`
6.2 Add Tailwind, ESLint, Prettier, Vitest, RTL, TanStack Query, Zustand, React Router, Axios, RHF, Zod
6.3 Path aliases, env (`VITE_API_URL`)
6.4 `openapi-typescript` script
6.5 Login page + auth store + JWT interceptor + protected route
6.6 First Vitest test
**Exit**: `npm run build` green, login flow works against backend

### PHASE 7 — CI/CD Foundation
7.1 `.github/workflows/ci-backend.yml`
7.2 `.github/workflows/ci-frontend.yml`
7.3 Branch protection rules on `main` and `dev`
7.4 Dependabot config
7.5 Test PR → verify green CI
**Exit**: green checkmarks on test PR

### PHASE 8 — Core CRUD (post-plan)
Units, residents, bills — each as TIER 3 brainstorm → plan → execute → verify cycle.

### PHASE 9 — Domain Workflows
Complaints, maintenance, facility booking, visitors — per-domain TIER 3 cycles.

### PHASE 10 — Dashboard + Observability
Role-based dashboards, Actuator + Prometheus, structured logging.

### PHASE 11 — Deployment
Dockerize, choose host, staging env, prod env, smoke tests, rollback rehearsal.

---

## 9. Risks

| # | Risk | L | I | Mitigation |
|---|---|---|---|---|
| R1 | winget install fails on Windows | M | H | Manual installer fallback URLs ready |
| R2 | Java 8/17 coexistence breaks siblings | M | M | Per-project JAVA_HOME; verify CREAMS still builds |
| R3 | Anep has different stack expectations | M | H | Confirm before renaming dir or creating repo |
| R4 | PDF has structural issues beyond typos | M | M | Re-read in Phase 3, document in `docs/adr/0001-schema.md` |
| R5 | Testcontainers slow on Windows | M | M | Keep suite < 2 min; CI gate so local skipping is OK |
| R6 | JWT refresh rotation locks users out | L | H | Extensive security tests; feature flag to disable rotation |
| R7 | Scope creep from Anep | H | M | Lock scope in signed-off plan |
| R8 | PDPA: real resident data committed | L | H | `.gitignore` + secret scanning + synthetic seed only |
| R9 | Stack duplication with Portfolio (recruiter view) | M | L | Differentiate via rich domain logic |
| R10 | Flyway migration ordering breaks | M | M | Never edit existing; always add new `Vn__` |
| R11 | **Cross-tenant data leak** | L | **CRITICAL** | Three-layer defence (JWT, service, DB RLS); ArchUnit test; mandatory isolation tests |
| R12 | Forgetting tenant_id in raw/native SQL | M | **CRITICAL** | RLS catches at DB; discourage native queries in review |
| R13 | Tenant onboarding partial state | M | M | `@Transactional` boundary; idempotency on slug |

---

## 10. Open Questions

### Resolved
- ✅ Multi-tenancy: from day 1 (real-world SaaS)
- ✅ Java: Corretto 17 alongside 8, per-project JAVA_HOME
- ✅ Commit workflow: user reviews/edits every message; no pushes
- ✅ Tenant resolution: header in dev, subdomain in prod

### Still open (do not block Phase 0)
1. Anep alignment on stack + repo location (FaisalHanafi98 vs shared org)
2. GitHub repo visibility (private recommended)
3. Deployment target (Railway/Render/Fly.io/VPS) — defer to Phase 11
4. Mobile timeline → recommend pure-web-first
5. Billing currency (MYR only or multi-currency?)
6. Language support (EN only or EN+BM?)
7. Tenant plan tiers — deferred (no `plan` column for now)
8. Super-admin model — recommend separate `super_admins` table

---

## 11. Verification (proves the plan worked)

End of Phases 0–7, all true:
- [ ] `java -version` 17+, `mvn -v` 3.9+, `node -v` 18+, `docker ps` works, `gh auth status` authenticated
- [ ] `docker compose up -d` → postgres healthy
- [ ] `mvn verify` → BUILD SUCCESS, ≥70% coverage on touched files, all migrations apply cleanly
- [ ] `npm run build && npm run test` → green
- [ ] `gh repo view` → repo exists, `main` protected (after Anep go-ahead)
- [ ] Test PR → both CI workflows green
- [ ] Login flow: seeded Admin → protected endpoint → 200
- [ ] Roles (Admin, Manager, Resident, Guard) demonstrate distinct permission results
- [ ] **Cross-tenant isolation proven**: tenant A cannot read/write tenant B; RLS enforced at DB layer
- [ ] **ArchUnit test** verifies every domain entity extends `TenantAwareBaseEntity`
- [ ] `docs/adr/0001-schema.md` documents PDF typo corrections
- [ ] Project `CLAUDE.md` exists, extends root SOP without contradiction

---

## 12. Critical Files (to be created)

| File | Purpose |
|---|---|
| `MyComunity/CLAUDE.md` | Project SOP extension |
| `MyComunity/README.md` | Setup, architecture, contribution guide |
| `MyComunity/.gitignore` | Java + Node + IDE + secrets |
| `MyComunity/.env.example` | Documented env var template |
| `MyComunity/MyComunity_PLAN.txt` | This plan, mirrored from `.claude/plans/` |
| `MyComunity/infra/docker-compose.yml` | Local postgres + pgadmin |
| `MyComunity/backend/pom.xml` | Maven config |
| `MyComunity/backend/src/main/resources/application.yml` | Base config |
| `MyComunity/backend/src/main/resources/application-dev.yml` | Dev profile |
| `MyComunity/backend/src/main/resources/db/migration/V1..V29__*.sql` | Flyway migrations |
| `MyComunity/frontend/package.json` | npm deps + scripts |
| `MyComunity/frontend/vite.config.ts` | Vite + Vitest config |
| `MyComunity/.github/workflows/ci-backend.yml` | Backend CI |
| `MyComunity/.github/workflows/ci-frontend.yml` | Frontend CI |
| `MyComunity/docs/adr/0001-schema.md` | Schema decisions + typo corrections |
| `MyComunity/docs/adr/0002-auth.md` | JWT + RBAC + tenancy design |

---

*Plan reflects: System Architect (modularity, package-by-feature, tenancy boundaries), Tech Lead (TDD + Testcontainers), DevOps (GitHub Actions + Dockerized Postgres + branch protection), QA (coverage gates + cross-tenant isolation tests), Security (3-layer tenant defence + JWT rotation + bcrypt + OWASP scan + PDPA-safe seeds), PM (phased scope + Anep sign-off gate), Research (Flyway + TanStack Query + openapi-typescript).*

---
*Last updated: 2026-04-08 — initial creation. Mirror of `C:\Users\User1\.claude\plans\wild-hopping-lightning.md`*

~~~~


## SOURCE: projects/baiti/README.md

SHA256 of original: d08773fbb8b3bc1995325d083b9ec506ba59aa74f238a60b300439b08d28edf4

~~~~text
# BAiTI

Multi-tenant SaaS condominium/community management platform. One deployment serves many communities; each community's data is isolated at three independent layers (JWT claim → application tenant filter → PostgreSQL row-level security).

**Status**: pre-code. The complete engineering blueprint lives at [`docs/blueprint/`](docs/blueprint/README.md) — start there. Implementation proceeds by executing the AI work packets in [`docs/blueprint/08_ai_packets/`](docs/blueprint/08_ai_packets/README.md), currently at **P02 (backend skeleton)**.

## Stack

Spring Boot 3 · Java 17+ · Maven · PostgreSQL 16 (+RLS) · Flyway · React 18 · TypeScript · Vite · Tailwind · TanStack Query · JUnit 5 + Testcontainers · Vitest · GitHub Actions

## Layout

```
backend/    Spring Boot (package root my.baiti)      — arrives at P02
frontend/   Vite + React + TS                         — arrives at P07
infra/      docker-compose dev DB + Dockerfiles
docs/       blueprint/ (source of truth) · adr/ · ai-context/ · audits/ · …
meeting/    collaboration records
```

## Quickstart (dev)

```bash
cp .env.example .env            # fill in passwords + JWT_SECRET
docker compose -f infra/docker-compose.yml up -d
cd backend && ./mvnw spring-boot:run    # after P02
cd frontend && npm install && npm run dev    # after P07
```

## Ground rules

Agents and humans alike: read [`CLAUDE.md`](CLAUDE.md). Highlights: TDD always; tenant isolation is proven by tests before any feature work; no secrets in the repo; commits are drafted → reviewed by Faisal → committed; **never push without explicit instruction**.

## Collaborators

Faisal Hanafi (backend lead) · Anep (frontend lead) — decisions log: `meeting/05_OUTCOME.md`.

*Legacy note: this project was planned under the name "MyComunity"; `MyComunity_PLAN.txt` and the data-model PDF are kept for traceability but are superseded by `docs/blueprint/`.*

~~~~
