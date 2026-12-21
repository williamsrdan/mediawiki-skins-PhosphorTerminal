<?php

namespace MediaWiki\Skin\PhosphorTerminal;

use MediaWiki\Html\Html;
use MediaWiki\Output\OutputPage;
use SkinTemplate;

/**
 * SkinTemplate class for the PhosphorTerminal skin
 *
 * Derived from the Timeless skin (GPL-2.0-or-later).
 *
 * @ingroup Skins
 */
class SkinPhosphorTerminal extends SkinTemplate {

	/**
	 * Apply the visitor's saved "falling characters off" choice before the page paints.
	 * The choice itself is stored by resources/main.js in localStorage ('pt-rain').
	 *
	 * @param OutputPage $out
	 */
	public function initPage( OutputPage $out ) {
		parent::initPage( $out );

		$script = "(function(){try{if(localStorage.getItem('pt-rain')==='off'){"
			. "document.documentElement.className+=' pt-rain-off';}}catch(e){}}());";
		$out->addHeadItem(
			'phosphorterminal-rain',
			Html::inlineScript( $script, $out->getCSP()->getNonce() )
		);
	}
}
